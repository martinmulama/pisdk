import { createPortal } from 'react-dom'
import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
import brandImage from '../assets/pisdk-brand-lockup.webp'

const menu = ['Home', 'About us', 'Our work', 'Current pilots', 'Get involved', 'Contact']

const navigationTargets = {
  Home: '/#top',
  'About us': '/#about-us',
  'Our work': '/our-work',
  'Current pilots': '/#current-pilots',
  'Get involved': '/#get-involved',
  Contact: '/#contact',
}

export function Brand() {
  return <a className="brand" href="/#top" aria-label="PISDK — Paragon Institute of Sustainable Development Kenya" />
}

export function DesktopNav({ initialActiveIndex = 0 } = {}) {
  const navRef = useRef(null)
  const navBrandRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex)
  const [navHalfHeight, setNavHalfHeight] = useState(100)

  const syncNavHeight = useCallback(() => {
    const nav = navRef.current
    if (nav) {
      const nextHalfHeight = nav.offsetHeight / 2
      setNavHalfHeight((current) => Math.abs(current - nextHalfHeight) < .5 ? current : nextHalfHeight)
    }
  }, [])

  useLayoutEffect(() => {
    syncNavHeight()
    window.addEventListener('resize', syncNavHeight)
    return () => window.removeEventListener('resize', syncNavHeight)
  }, [syncNavHeight])

  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(min-width: 1200px) and (orientation: landscape)', () => {
      const source = document.querySelector('.hero .brand')
      const destination = navBrandRef.current
      const hero = document.querySelector('.hero')
      const nav = navRef.current
      if (!source || !destination || !hero || !nav) return undefined

      const targetWidth = () => Math.min(132, Math.max(112, window.innerWidth * .083))
      const targetHeight = () => targetWidth() / 2.475
      const resetAtSource = () => {
        const sourceBounds = source.getBoundingClientRect()
        gsap.set(destination, {
          visibility: 'visible',
          left: sourceBounds.left,
          top: sourceBounds.top,
          width: sourceBounds.width,
          height: sourceBounds.height,
          backgroundSize: '100% auto',
          backgroundPosition: '50% 50%',
          clipPath: 'inset(0 0 0 0)',
          x: 0,
          y: 0,
        })
      }
      const targetLeft = () => nav.getBoundingClientRect().right - targetWidth()
      const targetTop = () => Math.max(22, Math.min(34, window.innerHeight * .032))
      const restoreAtHeroTop = (trigger) => {
        if (!trigger || trigger.progress <= .001) resetAtSource()
      }

      let firstResizeFrame = 0
      let settledResizeFrame = 0
      let timeline
      const syncGeometryAfterResize = () => {
        cancelAnimationFrame(firstResizeFrame)
        cancelAnimationFrame(settledResizeFrame)
        firstResizeFrame = requestAnimationFrame(() => {
          settledResizeFrame = requestAnimationFrame(() => {
            const trigger = timeline?.scrollTrigger
            if (!trigger) return
            trigger.refresh()
            if (trigger.progress <= .001) resetAtSource()
            else timeline.invalidate().progress(trigger.progress, false)
          })
        })
      }

      resetAtSource()
      gsap.set(source, { visibility: 'hidden' })

      timeline = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: '35% top',
          scrub: .2,
          invalidateOnRefresh: true,
          onRefreshInit: resetAtSource,
          onRefresh: (trigger) => {
            if (trigger.progress <= .001) resetAtSource()
            else timeline?.invalidate().progress(trigger.progress, false)
          },
          onUpdate: restoreAtHeroTop,
        },
      })

      timeline.to(destination, {
        left: targetLeft,
        top: targetTop,
        width: targetWidth,
        height: targetHeight,
        backgroundSize: '265.41% auto',
        backgroundPosition: '81.78% 50%',
        ease: 'none',
      }, 0)

      const sizeObserver = new ResizeObserver(syncGeometryAfterResize)
      sizeObserver.observe(hero)
      sizeObserver.observe(nav)
      window.addEventListener('resize', syncGeometryAfterResize)

      return () => {
        cancelAnimationFrame(firstResizeFrame)
        cancelAnimationFrame(settledResizeFrame)
        sizeObserver.disconnect()
        window.removeEventListener('resize', syncGeometryAfterResize)
        gsap.set(source, { clearProps: 'visibility' })
        gsap.set(destination, { clearProps: 'all' })
      }
    })

    return () => media.revert()
  }, [])

  return (
    <>
      <nav
        ref={navRef}
        className="desktop-nav"
        aria-label="Primary navigation"
        style={{ '--nav-half-height': `${navHalfHeight}px` }}
      >
        {menu.map((item, index) => (
          <a
            className={index === activeIndex ? 'active' : ''}
            data-nav-index={index}
            href={navigationTargets[item]}
            key={item}
            aria-current={index === activeIndex ? 'page' : undefined}
            onClick={() => setActiveIndex(index)}
          >
            {item}
          </a>
        ))}
      </nav>
      {createPortal(
        <a
          ref={navBrandRef}
          className="desktop-nav__brand"
          href="/#top"
          aria-label="Back to the PISDK homepage"
          style={{ '--brand-image': `url(${brandImage})` }}
        />,
        document.body
      )}
    </>
  )
}

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        className={`mobile-menu-toggle${isOpen ? ' is-open' : ''}`}
        type="button"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav id="mobile-navigation" className={`mobile-nav${isOpen ? ' is-open' : ''}`} aria-label="Mobile navigation">
        {menu.map((item) => (
          <a href={navigationTargets[item]} key={item} onClick={() => setIsOpen(false)}>{item}</a>
        ))}
      </nav>
    </>
  )
}

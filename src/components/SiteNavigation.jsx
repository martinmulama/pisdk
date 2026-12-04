import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import brandEmblem from '../assets/pisdk-emblem.png'

const menu = ['Home', 'About us', 'Our work', 'Current pilots', 'Get involved', 'Contact']

const navigationTargets = {
  // Home is a canonical route, not an in-page anchor. Keeping it fragment-free
  // prevents every return journey from Work from becoming `/#top`.
  Home: '/',
  'About us': '/#about-us',
  'Our work': '/our-work',
  'Current pilots': '/#current-pilots',
  'Get involved': '/#get-involved',
  Contact: '/#contact',
}

export function Brand() {
  return (
    <a className="brand" href="/" aria-label="PISDK — Paragon Institute of Sustainable Development Kenya">
      <span className="brand__lockup" aria-hidden="true">
        <span className="brand__descriptor">PARAGON INSTITUTE OF<br />SUSTAINABLE DEVELOPMENT KENYA</span>
        <span className="brand__emblem"><img src={brandEmblem} alt="" /></span>
        <span className="brand__wordmark"><span>PIS</span><b>D</b><b className="brand__wordmark-k">K</b></span>
      </span>
    </a>
  )
}

export function DesktopNav({ initialActiveIndex = 0 } = {}) {
  const navRef = useRef(null)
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

  return (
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

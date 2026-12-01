import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import brandImage from '../assets/pisdk-brand-lockup.webp'
import workHeroBuilder from '../assets/work-hero-builder.webp'
import workHeroMaterials from '../assets/work-hero-materials.webp'
import workHeroCommunity from '../assets/work-hero-community.webp'
import consultationStrategyGlyph from '../assets/consultation-glyph-strategy.webp'
import consultationMaterialsGlyph from '../assets/consultation-glyph-materials.webp'
import consultationDesignGlyph from '../assets/consultation-glyph-design.webp'
import consultationWasteGlyph from '../assets/consultation-glyph-waste.webp'
import consultationPolicyGlyph from '../assets/consultation-glyph-policy.webp'
import { Brand, DesktopNav, MobileNav } from '../components/SiteNavigation'
import '../styles/work-page.css'

const workPageCategories = [
  {
    title: 'Consultation Services',
    copy: 'Practical guidance for contractors, developers, county governments, NGOs, and companies ready to build more sustainably.',
  },
  {
    title: 'Circular Construction & Material Recovery',
    copy: 'Climate-appropriate design, careful deconstruction, and the recovery of valuable materials for practical reuse.',
  },
  {
    title: 'Community Rebuilding & Shared Learning',
    copy: 'Rebuilding community infrastructure while creating inclusive workshops and dialogue spaces for local change-makers.',
  },
]

const consultationServices = [
  { title: 'Sustainability Strategy', copy: 'Circular economy roadmaps for construction firms, waste management plans for counties.', icon: 'strategy' },
  { title: <>Sustainable<br />Materials Sourcing</>, copy: 'Guidance on reclaimed construction materials, bamboo, hempcrete, recycled plastics, glass, tyres.', icon: 'materials' },
  { title: <>Sustainable Design &<br />Construction</>, copy: 'Low-carbon building techniques, passive solar design, natural ventilation, water efficiency, deconstruction planning, design for disassembly.', icon: 'design' },
  { title: <>Waste<br />Management</>, copy: 'C&D waste audits, waste stream analysis, landfill diversion plans, recycling system design.', icon: 'waste' },
  { title: 'Policy Advice', copy: 'Drafting C&D waste reuse guidelines, circular economy policy frameworks for local government.', icon: 'policy' },
]

const sustainableDesignPractices = [
  { title: 'Low-carbon building techniques', copy: 'Reducing cement use, alternative foundations, recycled aggregate concrete', angle: '0deg', counterAngle: '0deg', accent: '#75b900', ink: '#241c14' },
  { title: 'Passive solar design', copy: 'Orientation, shading, thermal mass, natural heating and cooling', angle: '51.4286deg', counterAngle: '-51.4286deg', accent: '#dfa900', ink: '#241c14' },
  { title: 'Natural ventilation', copy: 'Window placement, cross-ventilation, stack effect cooling', angle: '102.8571deg', counterAngle: '-102.8571deg', accent: '#087547', ink: '#fffdf5' },
  { title: 'Water efficiency', copy: 'Rainwater harvesting, greywater systems, low-fixture design', angle: '154.2857deg', counterAngle: '-154.2857deg', accent: '#86c800', ink: '#241c14' },
  { title: 'Material optimisation', copy: 'Using reclaimed and local materials, reducing waste, right-sizing structures', angle: '205.7143deg', counterAngle: '-205.7143deg', accent: '#b97000', ink: '#fffdf5' },
  { title: 'Design for deconstruction', copy: 'Buildings designed so materials can be easily recovered at end of life', angle: '257.1429deg', counterAngle: '-257.1429deg', accent: '#737a00', ink: '#fffdf5' },
  { title: 'Climate-resilient construction', copy: 'Flood-resistant foundations, ventilation for heat, durable materials for extreme weather', angle: '308.5714deg', counterAngle: '-308.5714deg', accent: '#405615', ink: '#fffdf5' },
]

function WorkHeroVisual({ className, image, label }) {
  return <figure className={`work-page-hero__visual ${className}`}><img src={image} alt={label} /></figure>
}

function WorkPageAccordion() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeCategory = workPageCategories[activeIndex]

  return (
    <section className="work-page-accordion" aria-labelledby="work-page-accordion-heading">
      <div className="work-page-accordion__inner">
        <div className="work-page-accordion__heading">
          <p>Our Work</p>
          <h2 id="work-page-accordion-heading" className="work-page-accordion__sr-heading">Our work categories</h2>
        </div>
        <div className="work-page-accordion__content">
          <div className="work-page-accordion__list" aria-label="Our work categories">
            {workPageCategories.map((category, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={category.title}
                  id={`work-category-tab-${index}`}
                  className={isActive ? 'is-active' : ''}
                  type="button"
                  aria-expanded={isActive}
                  aria-controls="work-category-panel"
                  onClick={() => setActiveIndex(index)}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                >
                  {category.title}
                </button>
              )
            })}
          </div>
          <div id="work-category-panel" className="work-page-accordion__detail" aria-labelledby={`work-category-tab-${activeIndex}`} aria-live="polite">
            <p>{activeCategory.copy}</p>
          </div>
        </div>
        <a className="work-page-accordion__cta" href="#work-page-mission">Explore our work <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}

function ConsultationServiceIcon({ type }) {
  const icons = {
    strategy: consultationStrategyGlyph,
    materials: consultationMaterialsGlyph,
    design: consultationDesignGlyph,
    waste: consultationWasteGlyph,
    policy: consultationPolicyGlyph,
  }

  return <span className="consultation-services__icon" aria-hidden="true"><img src={icons[type]} alt="" /></span>
}

function ConsultationServices() {
  return (
    <section id="consultation-services" className="consultation-services" aria-labelledby="consultation-services-title">
      <div className="consultation-services__backdrop" aria-hidden="true" />
      <div className="consultation-services__canvas">
        <div className="consultation-services__content">
          <header className="consultation-services__header">
            <h2 id="consultation-services-title">Consultation Services</h2>
            <span aria-hidden="true" />
            <p>We offer professional consultation to contractors, developers, county governments, NGOs, and companies who want to build more sustainably, but do not know where to start.</p>
          </header>
          <div className="consultation-services__items">
            {consultationServices.map((service) => (
              <article className="consultation-services__item" key={service.icon}>
                <ConsultationServiceIcon type={service.icon} />
                <h3>{service.title}</h3>
                <p>{service.copy}</p>
              </article>
            ))}
          </div>
          <p className="consultation-services__statement">We listen. Then we advise.</p>
        </div>
      </div>
    </section>
  )
}

function SustainableDesignPractices({ orbitMotionRef }) {
  const [activePracticeIndex, setActivePracticeIndex] = useState(null)
  const [isPracticeExiting, setIsPracticeExiting] = useState(false)
  const exitTimerRef = useRef(null)
  const activePractice = activePracticeIndex === null ? null : sustainableDesignPractices[activePracticeIndex]

  const completePracticeConceal = () => {
    window.clearTimeout(exitTimerRef.current)
    setActivePracticeIndex(null)
    setIsPracticeExiting(false)
    orbitMotionRef.current?.finishInteraction()
  }

  const revealPractice = (index) => {
    window.clearTimeout(exitTimerRef.current)
    orbitMotionRef.current?.pauseForInteraction()
    setIsPracticeExiting(false)
    setActivePracticeIndex(index)
  }

  const concealPractice = () => {
    if (activePracticeIndex === null) return
    setIsPracticeExiting(true)
    window.clearTimeout(exitTimerRef.current)
    /* Animation events are the primary completion path. The fallback keeps a
       browser-specific mask event from ever leaving a colour layer stranded. */
    exitTimerRef.current = window.setTimeout(completePracticeConceal, 650)
  }

  const finishPracticeConceal = () => {
    if (!isPracticeExiting) return
    completePracticeConceal()
  }

  useEffect(() => () => window.clearTimeout(exitTimerRef.current), [])

  return (
    <section id="sustainable-design-practices" className={`design-principles${activePractice ? ' is-practice-active' : ''}${isPracticeExiting ? ' is-practice-exiting' : ''}`} aria-labelledby="design-principles-title">
      <div className="design-principles__canvas">
        <header className="design-principles__title">
          <h2 id="design-principles-title">Sustainable Design &amp;<br />Construction Practices</h2>
          <p className="design-principles__brief">We review your plans. We walk your site. We ask questions. Then we give you honest, practical advice. What works in one place may not work in another. We tailor everything.</p>
        </header>

        <div
          className="design-principles__orbit-stage"
          aria-label="Sustainable building practices"
          onMouseEnter={() => orbitMotionRef.current?.markPointerInside()}
          onMouseLeave={() => {
            concealPractice()
            orbitMotionRef.current?.markPointerOutside()
          }}
        >
          <div className="design-principles__orbit">
            {activePractice && (
              <div
                key={`fill-${activePractice.title}`}
                className="design-principles__selection-fill"
                style={{ '--selection-color': activePractice.accent, '--selection-ink': activePractice.ink }}
                onAnimationEnd={finishPracticeConceal}
                aria-hidden="true"
              />
            )}
            {activePractice && (
              <div key={`detail-${activePractice.title}`} className="design-principles__centre-detail" style={{ '--selection-ink': activePractice.ink }} aria-live="polite">
                <h3>{activePractice.title}</h3>
                <p>{activePractice.copy}</p>
              </div>
            )}
            <div className="design-principles__orbit-rotor">
              <ul className="design-principles__pills">
                {sustainableDesignPractices.map((practice, index) => (
                  <li
                    className={`design-principles__pill-anchor${activePracticeIndex === index ? ' is-active' : ''}`}
                    key={practice.title}
                    style={{
                      '--orbit-angle': practice.angle,
                      '--counter-angle': practice.counterAngle,
                      '--pill-accent': practice.accent,
                    }}
                  >
                    <button
                      className="design-principles__pill"
                      type="button"
                      aria-pressed={activePracticeIndex === index}
                      onMouseEnter={() => revealPractice(index)}
                      onMouseLeave={concealPractice}
                      onFocus={() => revealPractice(index)}
                    >
                      <span>{practice.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="design-principles__statement">
          <p className="design-principles__statement-title">Building better. Not<br />just greener. Smarter.</p>
          <p className="design-principles__brief">We help clients move beyond “green” buzzwords to practical, cost-effective, and climate-appropriate design and construction.</p>
        </aside>
      </div>
    </section>
  )
}

function useConsultationFocus(sectionRef) {
  useLayoutEffect(() => {
    const page = sectionRef.current
    if (!page) return undefined

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const section = page.querySelector('.consultation-services')
      const backdrop = page.querySelector('.consultation-services__backdrop')
      const header = page.querySelector('.consultation-services__header')
      const items = page.querySelector('.consultation-services__items')
      const statement = page.querySelector('.consultation-services__statement')
      if (!section || !backdrop || !header || !items || !statement) return undefined

      const finalTheme = {
        '--consultation-heading-color': '#241c14',
        '--consultation-rule-color': 'rgb(36 28 20 / .42)',
        '--consultation-copy-color': '#241c14',
        '--consultation-statement-color': '#241c14',
      }
      const openingTheme = {
        '--consultation-heading-color': '#fffdf5',
        '--consultation-rule-color': 'rgb(255 253 245 / .62)',
        '--consultation-copy-color': '#fffdf5',
        /* The conclusion deliberately lives below the green field, so it
           must retain page-ink contrast throughout the handoff. */
        '--consultation-statement-color': '#241c14',
      }
      const focusClip = () => {
        const backdropBox = backdrop.getBoundingClientRect()
        const itemsBox = items.getBoundingClientRect()
        const gutter = Math.max(18, Math.min(itemsBox.width * .022, 38))
        const toPercent = (value, size) => Math.max(0, Math.min(100, (value / size) * 100))
        const top = toPercent(itemsBox.top - backdropBox.top - gutter, backdropBox.height)
        const right = toPercent(backdropBox.right - itemsBox.right - gutter, backdropBox.width)
        const bottom = toPercent(backdropBox.bottom - itemsBox.bottom - gutter, backdropBox.height)
        const left = toPercent(itemsBox.left - backdropBox.left - gutter, backdropBox.width)
        return `inset(${top}% ${right}% ${bottom}% ${left}% round 3.5rem)`
      }
      const restoreTheme = () => Object.keys(finalTheme).forEach((property) => section.style.removeProperty(property))

      gsap.set(backdrop, { clipPath: 'inset(0% 0% 0% 0%)' })
      gsap.set(section, openingTheme)
      gsap.set(header, { clipPath: 'inset(0% 0% 100% 0%)', y: 24, willChange: 'transform,clip-path' })
      gsap.set(items, { clipPath: 'inset(0% 50% 0% 50% round 3.5rem)', willChange: 'clip-path' })

      const handoff = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          end: 'top -6%',
          scrub: .7,
          invalidateOnRefresh: true,
        },
      })
      handoff
        .to(backdrop, { clipPath: focusClip, duration: .56 }, 0)
        .to(header, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, duration: .26 }, .16)
        .to(items, { clipPath: 'inset(0% 0% 0% 0% round 3.5rem)', duration: .34 }, .32)
        .to(section, finalTheme, .42)

      return () => {
        handoff.kill()
        restoreTheme()
        gsap.set(backdrop, { clearProps: 'clipPath' })
        gsap.set([header, items], { clearProps: 'clipPath,transform,willChange' })
      }
    })

    return () => media.revert()
  }, [sectionRef])
}

function useDesignPrinciplesMotion(sectionRef, orbitMotionRef) {
  useLayoutEffect(() => {
    const page = sectionRef.current
    if (!page) return undefined

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const section = page.querySelector('.design-principles')
      const rotor = page.querySelector('.design-principles__orbit-rotor')
      const pills = Array.from(page.querySelectorAll('.design-principles__pill'))
      const briefs = Array.from(page.querySelectorAll('.design-principles__brief'))
      if (!section || !rotor || !pills.length || briefs.length !== 2) return undefined

      /* The orbit advances clockwise in deliberate steps; the pills
         counter-rotate by the same amount so their labels stay readable. */
      gsap.set(rotor, { rotation: 0, transformOrigin: '50% 50%', willChange: 'transform' })
      gsap.set(pills, { '--counter-turn': '0deg', willChange: 'transform' })
      gsap.set(briefs, { clipPath: 'inset(0 100% 0 0)', willChange: 'clip-path' })

      let isInReadingArea = false
      let isInteractionPaused = false
      let pointerIsInsideOrbit = false
      let interactionHasFinished = false
      let motion = null
      let pause = null
      let rotation = 0

      const advanceOrbit = () => {
        if (!isInReadingArea || isInteractionPaused) return

        const nextRotation = rotation + 13
        motion = gsap.timeline({
          defaults: { ease: 'sine.inOut' },
          onComplete: () => {
            rotation = nextRotation
            motion = null
            if (isInReadingArea && !isInteractionPaused) {
              pause = gsap.delayedCall(1.35, () => {
                pause = null
                advanceOrbit()
              })
            }
          },
        })
        motion
          .to(rotor, { rotation: nextRotation, duration: 1.1 }, 0)
          .to(pills, { '--counter-turn': `${-nextRotation}deg`, duration: 1.1 }, 0)
      }

      const startOrbit = () => {
        isInReadingArea = true
        if (isInteractionPaused) return
        if (motion) motion.play()
        else if (pause) pause.play()
        else advanceOrbit()
      }

      const pauseOrbit = () => {
        isInReadingArea = false
        motion?.pause()
        pause?.pause()
      }

      const resumeOrbit = () => {
        isInteractionPaused = false
        interactionHasFinished = false
        if (!isInReadingArea) return
        if (motion) motion.play()
        else if (pause) pause.play()
        else advanceOrbit()
      }

      orbitMotionRef.current = {
        markPointerInside: () => {
          pointerIsInsideOrbit = true
        },
        markPointerOutside: () => {
          pointerIsInsideOrbit = false
          if (isInteractionPaused && interactionHasFinished) resumeOrbit()
        },
        pauseForInteraction: () => {
          isInteractionPaused = true
          interactionHasFinished = false
          motion?.pause()
          pause?.pause()
        },
        finishInteraction: () => {
          /* Do not resume under a stationary cursor: a tile travelling below
             it would immediately re-trigger hover. Resume only after the
             pointer has genuinely left the circular interaction area. */
          interactionHasFinished = true
          if (!pointerIsInsideOrbit) resumeOrbit()
        },
      }

      const trigger = ScrollTrigger.create({
        /* The animation belongs to the orbit itself, not the whole section:
           it wakes as soon as the circle enters the reading area. */
        trigger: rotor,
        start: 'top 85%',
        end: 'bottom 15%',
        onEnter: startOrbit,
        onEnterBack: startOrbit,
        onLeave: pauseOrbit,
        onLeaveBack: pauseOrbit,
      })

      const briefReveal = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } })
      briefReveal.to(briefs, { clipPath: 'inset(0 0% 0 0)', duration: .85, stagger: .14 })

      const briefTrigger = ScrollTrigger.create({
        trigger: section,
        start: 'top 72%',
        onEnter: () => briefReveal.play(),
        onEnterBack: () => briefReveal.play(),
        onLeaveBack: () => briefReveal.reverse(),
      })

      return () => {
        orbitMotionRef.current = null
        trigger.kill()
        briefTrigger.kill()
        motion?.kill()
        pause?.kill()
        briefReveal.kill()
        gsap.set([rotor, ...pills, ...briefs], { clearProps: 'transform,clipPath,willChange' })
        pills.forEach((pill) => pill.style.removeProperty('--counter-turn'))
      }
    })

    return () => media.revert()
  }, [sectionRef, orbitMotionRef])
}

export default function WorkPage() {
  const pageRef = useRef(null)
  const orbitMotionRef = useRef(null)
  useConsultationFocus(pageRef)
  useDesignPrinciplesMotion(pageRef, orbitMotionRef)

  /* Home and Work share one mobile navigation treatment: the header belongs
     to the opening hero, then becomes the same persistent control surface
     after that hero has cleared. */
  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(max-width: 860px), (min-width: 861px) and (max-width: 1100px) and (max-height: 900px), (min-width: 861px) and (max-width: 1100px) and (min-height: 901px) and (orientation: portrait)', () => {
      const shell = pageRef.current
      const hero = shell?.querySelector('.work-page-hero')
      if (!shell || !hero) return undefined

      const setStickyNavigation = (isSticky) => shell.classList.toggle('mobile-nav-is-sticky', isSticky)
      const trigger = ScrollTrigger.create({
        trigger: hero,
        start: 'bottom top',
        onEnter: () => setStickyNavigation(true),
        onLeaveBack: () => setStickyNavigation(false),
        onRefresh: (self) => setStickyNavigation(self.scroll() >= self.start),
      })

      setStickyNavigation(window.scrollY >= trigger.start)
      return () => {
        setStickyNavigation(false)
        trigger.kill()
      }
    })

    return () => media.revert()
  }, [])

  return (
    <main ref={pageRef} id="top" className="page-shell work-page-shell hero-is-ready" style={{ '--brand-image': `url(${brandImage})` }}>
      <section className="work-page-hero" aria-labelledby="work-page-accordion-heading">
        <div className="mobile-hero-header"><Brand /><MobileNav /></div>
        <DesktopNav initialActiveIndex={2} />
        <div className="work-page-hero__canvas">
          <WorkPageAccordion />
          <div className="work-page-hero__visuals" aria-label="Construction, material recovery, and community rebuilding">
            <WorkHeroVisual className="work-page-hero__visual--builder" image={workHeroBuilder} label="A construction worker building with reclaimed materials" />
            <WorkHeroVisual className="work-page-hero__visual--materials" image={workHeroMaterials} label="Recovered roofing materials ready for reuse" />
            <WorkHeroVisual className="work-page-hero__visual--community" image={workHeroCommunity} label="Young people in a rebuilt community" />
          </div>
          <section className="work-page-hero__mission" id="work-page-mission" aria-label="Our work approach">
            <span aria-hidden="true" />
            <p>We work across the construction and waste management ecosystem, helping organisations and communities turn sustainability into something practical, affordable and lasting.</p>
          </section>
        </div>
      </section>
      <ConsultationServices />
      <SustainableDesignPractices orbitMotionRef={orbitMotionRef} />
    </main>
  )
}

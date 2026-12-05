import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '../lib/gsap'
import brandImage from '../assets/pisdk-brand-lockup.webp'
import workHeroBuilder from '../assets/work-hero-builder.webp'
import workHeroMaterials from '../assets/work-hero-materials.webp'
import workHeroCommunity from '../assets/work-hero-community.webp'
import storyRebuiltHome from '../assets/story-rebuilt-home.webp'
import storyDamagedHome from '../assets/story-damaged-home.webp'
import storyReclaimedScrap from '../assets/story-reclaimed-scrap.webp'
import impactRebuildWorker from '../assets/impact-rebuild-worker.webp'
import storyCommunityChildren from '../assets/story-community-children.webp'
import impactFoundationOfHope from '../assets/impact-foundation-of-hope.webp'
import supportCauseVolunteers from '../assets/support-cause-volunteers.webp'
import consultationStrategyGlyph from '../assets/consultation-glyph-strategy.webp'
import consultationMaterialsGlyph from '../assets/consultation-glyph-materials.webp'
import consultationDesignGlyph from '../assets/consultation-glyph-design.webp'
import consultationWasteGlyph from '../assets/consultation-glyph-waste.webp'
import consultationPolicyGlyph from '../assets/consultation-glyph-policy.webp'
import { Brand, DesktopNav, MobileNav } from '../components/SiteNavigation'
import { SiteFooter } from '../components/SiteFooter'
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

const deconstructionCarouselSlides = [
  {
    eyebrow: 'Deconstruction & Material Recovery',
    wheel: <>Planning to<br />demolish a<br /><em>building?</em></>,
    body: 'Choose deconstruction instead. We carefully dismantle structures for optimum material recovery, recovering doors, windows, timber, steel, masonry, sanitaryware, and roofing, keeping high-value waste out of landfills and the Nairobi River Basin.',
  },
  {
    eyebrow: 'Community Rebuilding',
    wheel: <>Turning reclaimed<br />materials into<br /><em>community infrastructure.</em></>,
    body: <>We turn reclaimed materials into community infrastructure. Our first major project is rebuilding the entire <strong>Foundation of Hope Youth Centre in Kibera,</strong> a safe space for over 300 vulnerable children and youth.</>,
  },
  {
    eyebrow: 'Circular Economy Workshops — C&D waste management',
    wheel: <><em>Training is<br />transformation.</em></>,
    body: 'Co-hosted in partnership with the Paragon Institute of Innovation (USA) and a coalition of technical organisations, our workshops deliver hands-on waste literacy training for local youth, women, waste pickers, and university students.',
  },
  {
    eyebrow: 'Engineering for Social Justice and Peace (ESJP) Forums',
    wheel: <>Dismantling<br />professional<br /><em>hierarchies.</em></>,
    body: 'We design and host localized dialogue spaces that dismantle professional hierarchies. These forums bring corporate builders, academics, grassroots organizers, and informal waste-fixers to the same table to challenge top-down blueprints and co-create equitable urban spaces.',
  },
  {
    eyebrow: 'PISDK ReUse Hub',
    wheel: <>Where reclaimed<br />materials find<br /><em>new life.</em></>,
    body: 'A retail outlet for affordable reclaimed building materials. Our prices are not guessed, they are co-created with the Kibera community members. (Opening soon)',
  },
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

function MobileConsultationService({ service }) {
  const homePalette = {
    strategy: 'recovery',
    materials: 'community',
    design: 'training',
    waste: 'consultation',
    policy: 'research',
  }[service.icon]

  return (
    <article className={`work-mobile-service work-mobile-service--${homePalette} consultation-services__mobile-item consultation-services__mobile-item--${service.icon}`}>
      <div className="work-mobile-service__circle consultation-services__mobile-circle">
        <ConsultationServiceIcon type={service.icon} />
        <h3>{service.title}</h3>
      </div>
      <p>{service.copy}</p>
    </article>
  )
}

function ConsultationServices() {
  return (
    <section id="consultation-services" className="consultation-services" aria-labelledby="consultation-services-title">
      <div className="consultation-services__canvas">
        <div className="consultation-services__backdrop" aria-hidden="true" />
        <div className="consultation-services__content">
          <header className="consultation-services__header">
            <h2 id="consultation-services-title">Consultation Services</h2>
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
          <div className="work-mobile-scroll-list consultation-services__mobile-list">
            {consultationServices.map((service) => <MobileConsultationService key={service.icon} service={service} />)}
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
          <h2 id="design-principles-title"><span>Sustainable Design &amp;</span><br /><span>Construction Practices</span></h2>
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
          <p className="design-principles__statement-title"><span>Building better. Not</span><br /><span>just greener. Smarter.</span></p>
          <p className="design-principles__brief">We help clients move beyond “green” buzzwords to practical, cost-effective, and climate-appropriate design and construction.</p>
        </aside>
      </div>
    </section>
  )
}

function SupportTheCause() {
  const sectionRef = useRef(null)

  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const media = gsap.matchMedia()
    media.add('(min-width: 1101px) and (prefers-reduced-motion: no-preference)', () => {
      const rings = Array.from(section.querySelectorAll('.support-cause__ring'))
      const cta = section.querySelector('.support-cause__cta')
      if (rings.length !== 2 || !cta) return undefined

      /* The bridge is intentionally lightweight: two transform-only moments
         of emphasis that keep the section calm while making its photo-rings
         feel alive as they enter the story. */
      gsap.set(rings, { y: 32, scale: .72, transformOrigin: '50% 50%', willChange: 'transform' })
      gsap.set(rings[0], { rotation: -24 })
      gsap.set(rings[1], { rotation: 24 })
      gsap.set(cta, { y: 18, clipPath: 'inset(0 100% 0 0)', willChange: 'transform,clip-path' })

      const entrance = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      })
      entrance
        .to(rings[0], { y: 0, scale: 1, rotation: 0, duration: .72, ease: 'back.out(1.45)' }, 0)
        .to(rings[1], { y: 0, scale: 1, rotation: 0, duration: .72, ease: 'back.out(1.45)' }, .13)
        .to(cta, { y: 0, clipPath: 'inset(0 0% 0 0)', duration: .5, ease: 'power2.out' }, .35)

      return () => {
        entrance.kill()
        gsap.set([...rings, cta], { clearProps: 'transform,clipPath,willChange' })
      }
    })

    return () => media.revert()
  }, [])

  return (
    <section ref={sectionRef} className="support-cause" aria-label="Support the cause">
      <div className="support-cause__canvas">
        <p className="support-cause__statement" aria-label="Support the Work.">
          <span>Supp</span>
          <span className="support-cause__ring support-cause__ring--warm"><img src={supportCauseVolunteers} alt="Volunteers building together" /></span>
          <span>rt</span>
          <span className="support-cause__the">the</span>
          <span>W</span>
          <span className="support-cause__ring support-cause__ring--green"><img src={storyRebuiltHome} alt="A rebuilt home" /></span>
          <span>rk.</span>
        </p>
        <p className="support-cause__brief">You can get involved by donating building materials for community housing, partnering through sponsorships, volunteering with our team in Kibera, or visiting our project sites firsthand.</p>
        <a className="support-cause__cta" href="/#get-involved">Get Involved <span aria-hidden="true">→</span></a>
      </div>
    </section>
  )
}

function DeconstructionCarousel() {
  const sectionRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const closeDetailsRef = useRef(null)
  const [activeDetail, setActiveDetail] = useState(null)
  const isDetailOpen = activeDetail !== null
  const isCommunityDetail = activeDetail === 1
  const isTrainingDetail = activeDetail === 2
  const isEsjpDetail = activeDetail === 3

  useEffect(() => {
    if (!isDetailOpen) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveDetail(null)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    window.requestAnimationFrame(() => closeDetailsRef.current?.focus())

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isDetailOpen])

  useLayoutEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return undefined

    const media = gsap.matchMedia()
    /* Pinning is reserved for the full desktop canvas. At elevated browser
       zooms (and tablets), the regular vertical layout remains more stable
       than a cramped horizontal pin. */
    media.add('(min-width: 1101px) and (prefers-reduced-motion: no-preference)', () => {
      const wheels = Array.from(track.querySelectorAll('.deconstruction-carousel__wheel'))
      /* Copy stays upright for reading; the lime base stripe remains part of
         the physical wheel and therefore rolls with it. */
      const wheelLabels = Array.from(track.querySelectorAll('.deconstruction-carousel__wheel > p'))
      const rightRail = section.parentElement?.querySelector('.consultation-services__content')
      const rightInset = () => rightRail
        ? Math.max(0, viewport.getBoundingClientRect().right - rightRail.getBoundingClientRect().right)
        : 0
      /* The visible scroll window is intentionally asymmetric: open at the
         left viewport edge, bounded at the shared right content rail. */
      const travel = () => Math.max(0, track.scrollWidth - (viewport.clientWidth - rightInset()))
      const wheelTurns = () => {
        const wheelSize = wheels[0]?.getBoundingClientRect().width || 1
        return -(travel() / (Math.PI * wheelSize)) * 360
      }

      /* Pin only the visual viewport. The track and every wheel use GPU
         transforms, while a short scrub gives the rolling motion weight. */
      gsap.set(wheels, { transformOrigin: '50% 50%', willChange: 'transform' })
      gsap.set(wheelLabels, { transformOrigin: '50% 50%', willChange: 'transform' })
      gsap.set(track, { willChange: 'transform' })
      const journey = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          /* The canvas meets the viewport at its natural document position.
             Pinning at that same top edge avoids a vertical correction jump. */
          start: 'top top',
          end: () => `+=${Math.max(window.innerHeight * 1.65, travel() * .92)}`,
          pin: viewport,
          scrub: .28,
          anticipatePin: 1,
          fastScrollEnd: true,
          invalidateOnRefresh: true,
        },
      })
      journey
        .to(track, { x: () => -travel(), ease: 'none', duration: 1 }, 0)
        .to(wheels, { rotation: () => wheelTurns(), ease: 'none', duration: 1 }, 0)
        .to(wheelLabels, { rotation: () => -wheelTurns(), ease: 'none', duration: 1 }, 0)

      return () => {
        journey.kill()
        gsap.set([track, ...wheels, ...wheelLabels], { clearProps: 'transform,willChange' })
      }
    })

    media.add('(max-width: 700px) and (prefers-reduced-motion: no-preference)', () => {
      const banners = Array.from(track.querySelectorAll('.deconstruction-carousel__banner'))
      const animations = banners.map((banner) => {
        const wheel = banner.querySelector('.deconstruction-carousel__wheel')
        const label = wheel?.querySelector('p')
        if (!wheel || !label) return null

        /* Mobile remains document-flow for performance. Each wheel rolls a
           short distance into its already-laid-out position as its story
           enters the viewport—no pinning, reflow, or scroll scrub needed. */
        gsap.set(wheel, { x: -72, rotation: -300, transformOrigin: '50% 50%', willChange: 'transform' })
        gsap.set(label, { rotation: 300, transformOrigin: '50% 50%', willChange: 'transform' })
        return gsap.timeline({
          scrollTrigger: {
            trigger: banner,
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        })
          .to(wheel, { x: 0, rotation: 0, duration: .72, ease: 'power2.out' }, 0)
          .to(label, { rotation: 0, duration: .72, ease: 'power2.out' }, 0)
      }).filter(Boolean)

      return () => {
        animations.forEach((animation) => animation.kill())
        const mobileWheels = Array.from(track.querySelectorAll('.deconstruction-carousel__wheel'))
        const mobileLabels = Array.from(track.querySelectorAll('.deconstruction-carousel__wheel > p'))
        gsap.set([...mobileWheels, ...mobileLabels], { clearProps: 'transform,willChange' })
      }
    })

    return () => media.revert()
  }, [])

  return (
    <section ref={sectionRef} className="deconstruction-carousel" aria-labelledby="deconstruction-carousel-title">
      <div className="deconstruction-carousel__canvas" ref={viewportRef}>
        <div className="deconstruction-carousel__track" ref={trackRef}>
          {deconstructionCarouselSlides.map((slide, index) => (
          <article className="deconstruction-carousel__banner" key={slide.eyebrow}>
            <div className="deconstruction-carousel__wheel" aria-hidden="true">
              <p>{slide.wheel}</p>
              <span />
            </div>
            <div className="deconstruction-carousel__copy">
              <p className="deconstruction-carousel__eyebrow" id={index === 0 ? 'deconstruction-carousel-title' : undefined}>{slide.eyebrow}</p>
              <p className="deconstruction-carousel__body">{slide.body}</p>
              {index < 4 ? (
                <button className="deconstruction-carousel__cta" type="button" onClick={() => setActiveDetail(index)}>Learn more <span aria-hidden="true">→</span></button>
              ) : (
                <a className="deconstruction-carousel__cta" href="#consultation-services">Learn more <span aria-hidden="true">→</span></a>
              )}
            </div>
          </article>
          ))}
        </div>
      </div>
      <section
        className={`deconstruction-detail${isDetailOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!isDetailOpen}
        aria-labelledby="deconstruction-detail-title"
      >
        <header className="deconstruction-detail__masthead">
          <p>{isCommunityDetail ? 'Community Rebuilding' : isTrainingDetail ? 'Circular Economy Training' : isEsjpDetail ? 'Engineering for Social Justice & Peace' : 'Deconstruction & Material Recovery'}</p>
          <button ref={closeDetailsRef} className="deconstruction-detail__close" type="button" onClick={() => setActiveDetail(null)} tabIndex={isDetailOpen ? 0 : -1} aria-label="Close work details">×</button>
        </header>
        <div className="deconstruction-detail__canvas">
          {isCommunityDetail ? (
            <>
              <div className="deconstruction-detail__intro">
                <p className="deconstruction-detail__eyebrow">Co-Creating Infrastructure with Dignity, Power, and Purpose.</p>
                <h2 id="deconstruction-detail-title">Community Rebuilding</h2>
              </div>

              <div className="deconstruction-detail__overview">
                <p className="deconstruction-detail__label">Our Philosophy: Beyond Top-Down Building</p>
                <div>
                  <p>We reject the top-down “banking model” of development. Engineers and experts do not parachute into communities with pre-packaged technical blueprints. Instead, we enter into a continuous, horizontal dialogue recognizing that local residents hold critical knowledge about their own environment, spatial needs, and structural vulnerabilities.</p>
                  <p>When communities actively participate in the <strong>Reverse-Design</strong> of their built environment, sorting materials, analyzing structural load choices, and co-designing spaces, they move from being passive recipients of aid to active co-designers of their own resilience.</p>
                </div>
              </div>

              <div className="deconstruction-detail__process">
                <p className="deconstruction-detail__label">Active Pilot: Foundation of Hope Youth Centre (Kibera)</p>
                <div>
                  <p className="deconstruction-detail__pilot-intro">Following severe seasonal rains in March 2026, structural collapse compromised the Foundation of Hope Youth Centre, a critical anchor in Kianda Village serving over 300 vulnerable youth and children.</p>
                  <ul>
                    <li><strong>Engineering Intervention:</strong> PISDK partnered with the CBO, Foundation of Hope, to rebuild the centre, assuming technical management while allowing the community to take charge of the rebuild. Our method: collective intelligence, community co-design, and a reverse-design model.</li>
                    <li><strong>Circular Integration:</strong> Phase 1 reconstruction utilized 100% salvaged timber, reclaimed masonry, doors, windows, and repurposed structural steel.</li>
                    <li><strong>An Unfolding Story:</strong> Every repaired section reveals another section in need. We are actively advancing Phase 2, which includes finishing works, interior fitting, and integrated sanitation infrastructure.</li>
                  </ul>
                </div>
              </div>

              <div className="deconstruction-detail__cta-block">
                <p>Whether you are donating salvaged building materials, sponsoring structural elements, or providing fiscal support, your investment directly builds community dignity.</p>
                <a href="/#get-involved" tabIndex={isDetailOpen ? 0 : -1}>Support the Foundation of Hope Rebuild <span aria-hidden="true">→</span></a>
              </div>

              <section className="deconstruction-detail__gallery" aria-labelledby="deconstruction-gallery-title">
                <div className="deconstruction-detail__gallery-heading">
                  <p className="deconstruction-detail__label">Gallery</p>
                  <h3 id="deconstruction-gallery-title">A rebuilding story, shaped with community.</h3>
                </div>
                <div className="deconstruction-detail__gallery-grid">
                  <figure className="deconstruction-detail__gallery-primary"><img src={impactFoundationOfHope} alt="Foundation of Hope Youth Centre in Kibera" /></figure>
                  <figure><img src={storyCommunityChildren} alt="Young people served by community rebuilding" /></figure>
                  <figure><img src={impactRebuildWorker} alt="A builder working with recovered materials" /></figure>
                  <figure><img src={storyRebuiltHome} alt="A completed rebuilt home" /></figure>
                </div>
              </section>
            </>
          ) : isTrainingDetail ? (
            <>
              <div className="deconstruction-detail__intro">
                <p className="deconstruction-detail__eyebrow">Equipping Local Communities with Green Construction Skills.</p>
                <h2 id="deconstruction-detail-title">Circular Economy Training</h2>
              </div>

              <div className="deconstruction-detail__overview">
                <p className="deconstruction-detail__label">Bridging the Skills Gap</p>
                <div>
                  <p>Transitioning from a linear “take-make-waste” construction sector to a circular model requires a skilled, technical workforce. Our training programs build practical, market-ready capabilities for local youth, women, and waste pickers—turning environmental management into sustainable livelihoods.</p>
                </div>
              </div>

              <div className="deconstruction-detail__process">
                <p className="deconstruction-detail__label">Core Training Modules</p>
                <ul>
                  <li><strong>Deconstruction &amp; Safety Protocols:</strong> Occupational health and safety (OHS), hazard identification, site clearance, and safe structural dismantling.</li>
                  <li><strong>Material Sorting &amp; Quality Grading:</strong> Hands-on categorization of salvaged timber, concrete aggregates, structural steel, and architectural hardware.</li>
                  <li><strong>Reverse-Design &amp; Upcycling:</strong> Basic carpentry, masonry, and fabrication techniques that transform salvaged waste into high-quality building components.</li>
                  <li><strong>Micro-Entrepreneurship in Waste Streams:</strong> Managing local inventory, logistics, and digital M-Pesa transaction tracking for circular enterprise.</li>
                </ul>
              </div>

              <div className="deconstruction-detail__impact">
                <p className="deconstruction-detail__label">Key Impact</p>
                <ul>
                  <li><strong>35+ Young People Trained:</strong> Gaining practical experience on active engineering sites in Nairobi.</li>
                  <li><strong>Pathways to Employment:</strong> Connecting trained youth directly to community construction projects and green contracting networks.</li>
                </ul>
              </div>

              <section className="deconstruction-detail__gallery" aria-labelledby="deconstruction-gallery-title">
                <div className="deconstruction-detail__gallery-heading">
                  <p className="deconstruction-detail__label">Gallery</p>
                  <h3 id="deconstruction-gallery-title">Training that grows practical opportunity.</h3>
                </div>
                <div className="deconstruction-detail__gallery-grid">
                  <figure className="deconstruction-detail__gallery-primary"><img src={supportCauseVolunteers} alt="Volunteers learning through hands-on construction work" /></figure>
                  <figure><img src={storyReclaimedScrap} alt="Materials ready for sorting and recovery" /></figure>
                  <figure><img src={impactRebuildWorker} alt="A worker using practical building skills" /></figure>
                  <figure><img src={storyCommunityChildren} alt="Young people supported through community work" /></figure>
                </div>
              </section>
            </>
          ) : isEsjpDetail ? (
            <>
              <div className="deconstruction-detail__intro">
                <p className="deconstruction-detail__eyebrow">Engineering that advances equity, inclusion, and community empowerment.</p>
                <h2 id="deconstruction-detail-title">Engineering for Social Justice &amp; Peace</h2>
              </div>

              <div className="deconstruction-detail__overview">
                <p className="deconstruction-detail__label">About ESJP Kenya</p>
                <div>
                  <p>The <strong>Engineering for Social Justice and Peace (ESJP) Kenya Chapter</strong> is a national platform bringing together academics, practicing engineers, students, community advocates, and industry leaders.</p>
                  <p>We explore how engineering interacts with human systems—such as housing, mobility, waste management, and water access—promoting practices that advance equity, inclusion, and community empowerment.</p>
                </div>
              </div>

              <div className="deconstruction-detail__process">
                <p className="deconstruction-detail__label">Core Objectives</p>
                <ul>
                  <li><strong>Promoting Justice-Oriented Engineering:</strong> Challenging top-down techno-centric paradigms to center human dignity and environmental ethics in technical designs.</li>
                  <li><strong>Cross-Sector Policy Dialogue:</strong> Hosting forums, roundtables, and convenings that bring together community organizers, policymakers, and engineers.</li>
                  <li><strong>Action Research &amp; Knowledge Exchange:</strong> Documenting grassroots engineering models and sharing best practices across global and local ESJP networks.</li>
                </ul>
              </div>

              <div className="deconstruction-detail__impact">
                <p className="deconstruction-detail__label">National Convenings</p>
                <ul>
                  <li>PISDK proudly serves as the local host and primary organizer for ESJP Kenya forums in Nairobi, fostering critical spaces where technical skills directly support community-led transformation.</li>
                </ul>
              </div>

              <div className="deconstruction-detail__cta-block">
                <p>Connect with a network of engineers, activists, and educators working toward justice-oriented engineering.</p>
                <a href="/#get-involved" tabIndex={isDetailOpen ? 0 : -1}>Get Involved with ESJP Kenya <span aria-hidden="true">→</span></a>
              </div>

              <section className="deconstruction-detail__gallery" aria-labelledby="deconstruction-gallery-title">
                <div className="deconstruction-detail__gallery-heading">
                  <p className="deconstruction-detail__label">Gallery</p>
                  <h3 id="deconstruction-gallery-title">Technical knowledge in service of community power.</h3>
                </div>
                <div className="deconstruction-detail__gallery-grid">
                  <figure className="deconstruction-detail__gallery-primary"><img src={storyCommunityChildren} alt="Young community members in Kibera" /></figure>
                  <figure><img src={supportCauseVolunteers} alt="People collaborating on a construction project" /></figure>
                  <figure><img src={impactFoundationOfHope} alt="A community-led rebuilding project" /></figure>
                  <figure><img src={impactRebuildWorker} alt="A construction worker building with recovered materials" /></figure>
                </div>
              </section>
            </>
          ) : (
            <>
              <div className="deconstruction-detail__intro">
                <p className="deconstruction-detail__eyebrow">Dismantling the Past to Build a Sustainable Future.</p>
                <h2 id="deconstruction-detail-title">Deconstruction &amp; Material Recovery</h2>
              </div>

              <div className="deconstruction-detail__overview">
                <p className="deconstruction-detail__label">Executive Overview</p>
                <div>
                  <p>Demolition treats structural materials as disposable waste, sending thousands of tonnes of usable timber, steel, and masonry straight into Nairobi’s landfills and river basins. At PISDK, we replace destructive demolition with <strong>systematic, engineering-led deconstruction.</strong></p>
                  <p>By carefully unbuilding structures, we intercept high-value construction materials at the source, test their structural integrity, and route them back into affordable community infrastructure.</p>
                </div>
              </div>

              <div className="deconstruction-detail__process">
                <p className="deconstruction-detail__label">Technical Process</p>
                <ol>
                  <li><strong>Structural Audit &amp; Salvage Assessment:</strong> Pre-deconstruction site surveys to inventory reusable materials, assess load-bearing capacity, and map safe dismantling sequences.</li>
                  <li><strong>Precision Dismantling:</strong> Manual and low-impact mechanical recovery of timber, structural steel, doors, windows, roofing sheets, and architectural hardware.</li>
                  <li><strong>Sorting &amp; Quality Testing:</strong> Rigorous on-site and lab sorting to evaluate material durability, safety, and re-entry potential for structural masonry and aggregates.</li>
                  <li><strong>Local Material Banking:</strong> Cataloging salvaged assets into an open inventory to inform our “Reverse-Design” architectural frameworks.</li>
                </ol>
              </div>

              <div className="deconstruction-detail__impact">
                <p className="deconstruction-detail__label">Key Impact</p>
                <ul>
                  <li><strong>Waste Intercepted:</strong> Over 90 tonnes of construction and demolition (C&amp;D) waste diverted from urban dumpsites.</li>
                  <li><strong>Environmental Protection:</strong> Reduced embodied carbon and river basin pollution in the Greater Nairobi Area.</li>
                </ul>
              </div>

              <div className="deconstruction-detail__cta-block">
                <p>Have a site prepared for renovation or demolition? Partner with PISDK to execute a circular deconstruction plan instead of a standard demolition.</p>
                <a href="/#get-involved" tabIndex={isDetailOpen ? 0 : -1}>Request a Deconstruction Consultation <span aria-hidden="true">→</span></a>
              </div>

              <section className="deconstruction-detail__gallery" aria-labelledby="deconstruction-gallery-title">
                <div className="deconstruction-detail__gallery-heading">
                  <p className="deconstruction-detail__label">Gallery</p>
                  <h3 id="deconstruction-gallery-title">Materials recovered. Communities rebuilt.</h3>
                </div>
                <div className="deconstruction-detail__gallery-grid">
                  <figure className="deconstruction-detail__gallery-primary"><img src={storyDamagedHome} alt="A home ready for careful material recovery" /></figure>
                  <figure><img src={storyReclaimedScrap} alt="Recovered construction materials" /></figure>
                  <figure><img src={impactRebuildWorker} alt="A builder working with recovered materials" /></figure>
                  <figure><img src={storyRebuiltHome} alt="A completed rebuilt home" /></figure>
                </div>
              </section>
            </>
          )}
        </div>
      </section>
    </section>
  )
}

function useConsultationFocus(sectionRef) {
  useLayoutEffect(() => {
    const page = sectionRef.current
    if (!page) return undefined

    const media = gsap.matchMedia()
    /* The expanding desktop field is an editorial enhancement. Compact
       layouts use a stable document-flow service grid instead, avoiding both
       unnecessary scroll work and a clipped mobile backdrop. */
    media.add('(min-width: 1101px) and (prefers-reduced-motion: no-preference)', () => {
      const section = page.querySelector('.consultation-services')
      const backdrop = page.querySelector('.consultation-services__backdrop')
      const content = page.querySelector('.consultation-services__content')
      const header = page.querySelector('.consultation-services__header')
      const items = page.querySelector('.consultation-services__items')
      const statement = page.querySelector('.consultation-services__statement')
      if (!section || !backdrop || !content || !header || !items || !statement) return undefined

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
        const contentBox = content.getBoundingClientRect()
        const itemsBox = items.getBoundingClientRect()
        const verticalGutter = Math.max(18, Math.min(itemsBox.width * .022, 38))
        const toPercent = (value, size) => Math.max(0, Math.min(100, (value / size) * 100))
        const top = toPercent(itemsBox.top - backdropBox.top - verticalGutter, backdropBox.height)
        /* The field hugs the shared content rails horizontally, while the
           vertical edges still focus tightly around the service row. */
        const right = toPercent(backdropBox.right - contentBox.right, backdropBox.width)
        const bottom = toPercent(backdropBox.bottom - itemsBox.bottom - verticalGutter, backdropBox.height)
        const left = toPercent(contentBox.left - backdropBox.left, backdropBox.width)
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

function useConsultationMobileReveal(sectionRef) {
  useLayoutEffect(() => {
    const page = sectionRef.current
    if (!page) return undefined

    const media = gsap.matchMedia()

    /* Mirror Home's mobile “What we do” rhythm: each circular service knot
       grows into place while its corresponding copy is uncovered by scroll.
       Desktop retains its separate focused-canvas interaction above. */
    media.add('(max-width: 600px) and (prefers-reduced-motion: no-preference)', () => {
      const services = Array.from(page.querySelectorAll('.consultation-services__mobile-list .work-mobile-service'))
      if (services.length !== consultationServices.length) return undefined

      const animations = services.map((service) => {
        const circle = service.querySelector('.work-mobile-service__circle')
        const copy = service.querySelector(':scope > p')
        if (!circle || !copy) return null

        /* This deliberately matches Home's MobileWorkService setup. */
        gsap.set(circle, { scale: .18, transformOrigin: '50% 50%', force3D: true })
        gsap.set(copy, {
          x: 14,
          clipPath: 'inset(0% 100% 0% 0%)',
          force3D: true,
        })

        return gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: service,
            start: 'top 76%',
            end: 'top 57%',
            scrub: .4,
            invalidateOnRefresh: true,
          },
        })
          .to(circle, { scale: 1, duration: .24 }, 0)
          .to(copy, { x: 0, clipPath: 'inset(0% 0% 0% 0%)', duration: .24 }, .04)
      }).filter(Boolean)

      return () => {
        animations.forEach((animation) => animation.kill())
        services.forEach((service) => {
          const circle = service.querySelector('.work-mobile-service__circle')
          const copy = service.querySelector(':scope > p')
          gsap.set([circle, copy], { clearProps: 'transform,clipPath' })
        })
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
      const mobileEditorialBlocks = [
        page.querySelector('.design-principles__title'),
        page.querySelector('.design-principles__statement'),
      ].filter(Boolean)
      const isMobileLayout = window.matchMedia('(max-width: 600px)').matches
      if (!section || !rotor || !pills.length || briefs.length !== 2 || mobileEditorialBlocks.length !== 2) return undefined

      /* The orbit advances clockwise in deliberate steps; the pills
         counter-rotate by the same amount so their labels stay readable. */
      gsap.set(rotor, { rotation: 0, transformOrigin: '50% 50%', willChange: 'transform' })
      gsap.set(pills, { '--counter-turn': '0deg', willChange: 'transform' })
      if (isMobileLayout) {
        /* On phones the two editorial blocks are separated by the orbit.
           They must each wait for their own arrival in the reading area;
           revealing both at the section's entrance makes the right-side
           “Building better…” moment happen offscreen. */
        gsap.set(mobileEditorialBlocks, { clipPath: 'inset(0 0 100% 0)', willChange: 'clip-path' })
      } else {
        gsap.set(briefs, { clipPath: 'inset(0 100% 0 0)', willChange: 'clip-path' })
      }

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

      const mobileBlockReveals = isMobileLayout
        ? mobileEditorialBlocks.map((block) => gsap.to(block, {
          clipPath: 'inset(0 0 0% 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: block,
            /* Each block starts only as it reaches the reader, including the
               right statement after the orbit. No opacity is involved. */
            start: 'top 84%',
            end: 'top 61%',
            scrub: .35,
            invalidateOnRefresh: true,
          },
        }))
        : []

      const briefReveal = isMobileLayout
        ? null
        : gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } })
      if (briefReveal) briefReveal.to(briefs, { clipPath: 'inset(0 0% 0 0)', duration: .85, stagger: .14 })

      const briefTrigger = isMobileLayout
        ? null
        : ScrollTrigger.create({
          trigger: section,
          start: 'top 72%',
          onEnter: () => briefReveal.play(),
          onEnterBack: () => briefReveal.play(),
          onLeaveBack: () => briefReveal.reverse(),
        })

      return () => {
        orbitMotionRef.current = null
        trigger.kill()
        briefTrigger?.kill()
        mobileBlockReveals.forEach((reveal) => reveal.kill())
        motion?.kill()
        pause?.kill()
        briefReveal?.kill()
        gsap.set([rotor, ...pills, ...briefs, ...mobileEditorialBlocks], { clearProps: 'transform,clipPath,willChange' })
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
  useConsultationMobileReveal(pageRef)
  useDesignPrinciplesMotion(pageRef, orbitMotionRef)

  /* Zoom, browser chrome, and web-font metrics can settle after the first
     ScrollTrigger measurement. Recreate matchMedia scenes after the viewport
     is stable, then refresh triggers, so switching zoom levels never leaves
     a desktop pin, mobile reveal, or orbit using stale geometry. */
  useEffect(() => {
    let firstFrame = 0
    let settledFrame = 0
    let settleTimer = 0

    const refreshAfterLayout = () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(settledFrame)
      window.clearTimeout(settleTimer)
      firstFrame = requestAnimationFrame(() => {
        settledFrame = requestAnimationFrame(() => {
          settleTimer = window.setTimeout(() => {
            gsap.matchMediaRefresh()
            ScrollTrigger.refresh()
            ScrollTrigger.update()
          }, 120)
        })
      })
    }

    const viewport = window.visualViewport
    window.addEventListener('resize', refreshAfterLayout)
    window.addEventListener('orientationchange', refreshAfterLayout)
    viewport?.addEventListener('resize', refreshAfterLayout)
    document.fonts?.ready.then(refreshAfterLayout).catch(() => {})
    refreshAfterLayout()

    return () => {
      cancelAnimationFrame(firstFrame)
      cancelAnimationFrame(settledFrame)
      window.clearTimeout(settleTimer)
      window.removeEventListener('resize', refreshAfterLayout)
      window.removeEventListener('orientationchange', refreshAfterLayout)
      viewport?.removeEventListener('resize', refreshAfterLayout)
    }
  }, [])

  /* Let the Work header begin naturally with the hero, then pin it after a
     short intentional scroll. The paired canvas offset in CSS preserves the
     document geometry when it becomes fixed. */
  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(max-width: 600px)', () => {
      const shell = pageRef.current
      const hero = shell?.querySelector('.work-page-hero')
      if (!shell || !hero) return undefined

      const setStickyNavigation = (isSticky) => shell.classList.toggle('mobile-nav-is-sticky', isSticky)
      const trigger = ScrollTrigger.create({
        trigger: hero,
        start: 'top -64px',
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
      <SupportTheCause />
      <DeconstructionCarousel />
      <SiteFooter />
    </main>
  )
}

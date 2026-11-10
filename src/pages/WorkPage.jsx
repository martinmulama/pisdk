import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from '../lib/gsap'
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
        '--consultation-statement-color': '#fffdf5',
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
      gsap.set(statement, { autoAlpha: 0, y: 12, willChange: 'transform,opacity' })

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
        .to(statement, { autoAlpha: 1, y: 0, duration: .2 }, .7)

      return () => {
        handoff.kill()
        restoreTheme()
        gsap.set(backdrop, { clearProps: 'clipPath' })
        gsap.set([header, items, statement], { clearProps: 'clipPath,transform,opacity,visibility,willChange' })
      }
    })

    return () => media.revert()
  }, [sectionRef])
}

export default function WorkPage() {
  const pageRef = useRef(null)
  useConsultationFocus(pageRef)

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
    </main>
  )
}

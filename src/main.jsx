import { useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { campaignFaq, caseStudies, conversionStrategies, insights, services, testimonial } from './content.js'
import './styles.css'

const assets = './assets/'
const email = 'hello@osumare.in'

function Art({ name, alt = '', width, height, eager = false, className }) {
  return (
    <img
      className={className}
      src={assets + name + '.webp'}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'auto' : 'async'}
    />
  )
}

function StartLink({ className = '' }) {
  return <a className={`button ${className}`} href="#contact">Get started</a>
}

function SectionHeading({ id, title, children }) {
  return (
    <div className="section-heading">
      <h2 id={id}>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function Brand({ eager = false }) {
  return (
    <a href="#home" className="brand" aria-label="Osumare home">
      <Art name="logo" width="172" height="96" eager={eager} />
    </a>
  )
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Elevate <strong>Real Estate Success</strong> with<br className="desktop-break" /> Osumare's Digital Expertise</h1>
        <p>Tailored Solutions for Thriving in the Digital Real Estate Landscape</p>
        <StartLink />
      </div>
      <picture className="hero-picture">
        <source media="(min-width: 1100px)" srcSet={assets + 'hero-clean.webp'} width="1440" height="1102" />
        <Art className="hero-art" name="hero-art" alt="Illustrated house with a We Need Marketing sign" width="1440" height="626" eager />
      </picture>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="about container" aria-labelledby="about-title">
      <SectionHeading id="about-title" title="Real Estate-Focused Digital Mastery" />
      <div className="split about-split">
        <Art name="growth" width="514" height="361" />
        <div>
          <h3>Unlock the Potential of Digital Real Estate Excellence</h3>
          <p>At Osumare, we understand that the real estate landscape demands a digital presence that aligns with the intricacies of property marketing. Our range of specialized services is meticulously designed to catapult your brand's success in the ever-evolving digital property market.</p>
          <StartLink />
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="services band" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading id="services-title" title="Our Service Offerings">
          Strategies that Drive Property Market Excellence
        </SectionHeading>
        <ul className="services-grid">
          {services.map(([title, description], index) => (
            <li className="service-card" key={title}>
              <Art name={`service-${index + 1}`} width="52" height="52" />
              <h3>{title}</h3>
              <p>{description}</p>
            </li>
          ))}
        </ul>
        <StartLink />
      </div>
    </section>
  )
}

function Insights() {
  return (
    <section className="insights container" aria-labelledby="insights-title">
      <SectionHeading id="insights-title" title="Navigating Real Estate's Digital Landscape">
        Insights for Real Estate Marketing Advantage
      </SectionHeading>
      <div className="insights-layout">
        <div className="insights-art"><Art name="expert" width="627" height="704" /></div>
        <ul className="insights-list">
          {insights.map(([title, description], index) => (
            <li className="insight-card" key={title}>
              <Art name={`insight-${index + 1}`} width="52" height="52" />
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function FeatureGrid({ title, id, items }) {
  return (
    <div className="feature-group">
      <SectionHeading id={id} title={title} />
      <ul className="feature-grid" aria-labelledby={id}>
        {items.map(([heading, description, icon]) => (
          <li key={heading}>
            <div className="feature-icon"><Art name={icon} width="128" height="128" /></div>
            <h3>{heading}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Conversions() {
  return (
    <section id="work" className="conversions container" aria-labelledby="conversions-title">
      <SectionHeading id="conversions-title" title="Driving Property Inquiries to Conversions">
        Streamlined Strategies for Real Estate Success
      </SectionHeading>
      <div className="split conversion-split">
        <Art name="property" width="469" height="418" />
        <div>
          <h3>Optimized Path to Property Purchase</h3>
          <p>In the dynamic realm of real estate, the journey from a property inquiry to a successful conversion demands a well-crafted approach. At Osumare, we specialize in guiding potential buyers through this journey seamlessly, maximizing inquiries-turned-conversions with expert strategies.</p>
          <StartLink />
        </div>
      </div>
      <FeatureGrid id="strategies-title" title="Driving Property Inquiries to Conversions" items={conversionStrategies} />
      <FeatureGrid id="work-title" title="Our Expertise in Action" items={caseStudies} />
    </section>
  )
}

function Testimonial() {
  const dialog = useRef(null)
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <SectionHeading id="testimonials-title" title="What Our Pharma Partners Say">
        Driving Transformations, One Brand at a Time
      </SectionHeading>
      <figure className="testimonial-card">
        <div className="portrait">
          <Art name="portrait-clean" alt="Tabish Khan" width="600" height="464" />
          <button type="button" className="portrait-action" aria-label="Read Tabish Khan’s testimonial" onClick={() => dialog.current.showModal()}>
            <span className="portrait-arrow" aria-hidden="true" />
          </button>
        </div>
        <figcaption className="testimonial-copy">
          <div className="quote-header">
            <Art name="tabish-avatar" width="80" height="80" />
            <strong>{testimonial.name}</strong>
            <Art className="quote-mark" name="quote-mark" width="64" height="57" />
          </div>
          <blockquote>{testimonial.quote}</blockquote>
        </figcaption>
      </figure>
      <div className="testimonial-controls" aria-label="Testimonial navigation">
        <button disabled type="button" aria-label="Previous testimonial">←</button>
        <button disabled type="button" aria-label="Next testimonial">→</button>
      </div>
      <dialog ref={dialog} className="quote-dialog" aria-labelledby="quote-title">
        <h2 id="quote-title">{testimonial.name}</h2>
        <blockquote>{testimonial.quote}</blockquote>
        <form method="dialog"><button className="button">Close</button></form>
      </dialog>
    </section>
  )
}

function Faq() {
  const [open, setOpen] = useState(2)
  return (
    <section className="faq" aria-labelledby="faq-title">
      <SectionHeading id="faq-title" title="Frequently Asked Questions">
        Pinpoint your audience with precision, ensuring your marketing efforts reach those most likely to engage with your brand.
      </SectionHeading>
      <div className="accordion">
        {[0, 1, 2].map(index => (
          <div key={index}>
            <h3>
              <button id={`question-${index}`} type="button" aria-expanded={open === index} aria-controls={`answer-${index}`} onClick={() => setOpen(open === index ? null : index)}>
                {campaignFaq.question}<span className="chevron" aria-hidden="true" />
              </button>
            </h3>
            <div id={`answer-${index}`} className="answer" hidden={open !== index}>
              <p>{campaignFaq.answer}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [draft, setDraft] = useState('')
  function prepareDraft(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const body = [
      `Name: ${form.get('name')}`,
      `Phone: ${form.get('phone') || 'Not provided'}`,
      `Email: ${form.get('email')}`,
      '',
      form.get('message'),
    ].join('\r\n')
    setDraft(`mailto:${email}?subject=Real%20estate%20marketing%20inquiry&body=${encodeURIComponent(body)}`)
  }

  return (
    <section id="contact" className="contact glow" aria-labelledby="contact-title">
      <SectionHeading id="contact-title" title="Connect with Our Digital Marketing Experts">
        Reach Out for Tailored Strategies and Results-Driven Solutions.<br />Let's Elevate Your Online Presence Together
      </SectionHeading>
      <form className="contact-form" onSubmit={prepareDraft} onInput={() => draft && setDraft('')}>
        <div className="form-grid">
          <div className="form-fields">
            <label>Name<input name="name" autoComplete="name" placeholder="Enter your name" required maxLength="120" /></label>
            <label>Phone<input name="phone" type="tel" autoComplete="tel" placeholder="Enter your phone number" maxLength="40" /></label>
            <label>Email<input name="email" type="email" autoComplete="email" placeholder="Enter your email address" required maxLength="180" /></label>
          </div>
          <label className="form-message">Message<textarea name="message" placeholder="Enter your message" required maxLength="1000" /></label>
        </div>
        <button className="button" type="submit">Get started</button>
        <div className="form-status" aria-live="polite">
          {draft && <p>Your email draft is ready. <a href={draft}>Open in your email app</a>.</p>}
        </div>
      </form>
    </section>
  )
}

const menu = [
  ['Home', '#home'], ['About', '#about'], ['Services', '#services'],
  ['Work', '#work'], ['Blog', 'https://osumare.com/blogs'], ['Career', 'https://osumare.com/career'],
]
const socials = [
  ['Share Osumare on X', 'https://x.com/intent/tweet?url=https%3A%2F%2Fosumare.com%2F'],
  ['Facebook', 'https://www.facebook.com/Osumare.Solutions'],
  ['YouTube', 'https://www.youtube.com/channel/UCS1jouxpI0IM1KxnvLqRttw'],
  ['Save Osumare on Pinterest', 'https://www.pinterest.com/pin/create/button/?url=https%3A%2F%2Fosumare.com%2F'],
  ['WhatsApp', 'https://wa.me/918459876226'],
  ['Instagram', 'https://www.instagram.com/osumaremarketingsolutions/'],
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-panel">
        <div className="footer-info">
          <Brand />
          <p>The best digital marketing agency in Pune with a proven track record of consistently delivering quality service.</p>
          <h2>Address</h2>
          <address>Survey No. 43, Pathare<br />Thube Nagar, Nagar<br />Road, Kharadi, Pune-14,<br />Maharashtra, India.</address>
          <h2>Contacts</h2>
          <a className="contact-link" href={`mailto:${email}`}><span aria-hidden="true">✉</span>{email}</a>
          <a className="contact-link" href="tel:+918459876226"><span aria-hidden="true">☎</span>+91 8459 8762 26</a>
        </div>
        <nav aria-label="Footer menu">
          <h2>Menu</h2>
          <ul>{menu.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}</ul>
        </nav>
        <nav aria-label="Social media">
          <h2>Social</h2>
          <ul className="socials">
            {socials.map(([name, href], index) => (
              <li key={name}><a href={href} aria-label={name}><Art name={`social-${index + 1}`} width="40" height="40" /></a></li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="copyright">© 2023 Osumare. All rights reserved.</p>
    </footer>
  )
}

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header id="home" className="site-header">
        <div className="container header-inner">
          <Brand eager />
          <a className="button button-outline" href="#contact">Contact us</a>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <Insights />
        <Conversions />
        <div className="glow">
          <section className="peace" aria-labelledby="peace-title">
            <SectionHeading id="peace-title" title="Your Peace of Mind">
              Through our conversion-focused strategies, we ensure that property seekers are not just visitors, but engaged prospects ready to make their next move in the real estate market.
            </SectionHeading>
            <StartLink />
          </section>
          <Testimonial />
        </div>
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)

import { useState } from 'react'
import { NavLink, Route, Routes } from 'react-router-dom'
import heroIllustration from './assets/hero-illustration.svg'
import './App.css'

const emptyForm = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  details: '',
}

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

const serviceCards = [
  {
    title: 'Website Development',
    text: 'Fast, responsive websites designed for growth and engagement.',
  },
  {
    title: 'IT Support',
    text: 'Reliable assistance for networks, systems, and tech operations.',
  },
  {
    title: 'Cloud Solutions',
    text: 'Scalable cloud services that help businesses move with confidence.',
  },
]

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">T</span>
          <div>
            <h2>TechNova IT</h2>
            <p>Smart digital solutions</p>
          </div>
        </div>
        <nav className="nav-links" aria-label="Primary navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <main className="page-content">{children}</main>

      <footer className="footer">
        <p>© 2026 TechNova IT. Built for modern business growth.</p>
      </footer>
    </div>
  )
}

function HomePage() {
  return (
    <section className="page-section hero-section">
      <div className="hero-copy">
        <p className="eyebrow">Professional IT Services</p>
        <h1>Creative technology that helps your business shine.</h1>
        <p className="intro-text">
          We build dependable websites, smart digital systems, and polished online experiences for growing brands.
        </p>
        <div className="button-row">
          <NavLink className="button primary" to="/services">
            Explore Services
          </NavLink>
          <NavLink className="button secondary" to="/projects">
            Start a Project
          </NavLink>
        </div>
        <div className="detail-list">
          <div>
            <h3>24/7 Support</h3>
            <p>Fast response times for urgent technical issues and business continuity.</p>
          </div>
          <div>
            <h3>Modern Design</h3>
            <p>Elegant interfaces built for clarity, trust, and better customer experiences.</p>
          </div>
          <div>
            <h3>Secure Delivery</h3>
            <p>Reliable systems with strong protection for data and daily operations.</p>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <div className="visual-card">
          <img src={heroIllustration} alt="IT services illustration" className="hero-image" />
        </div>
      </div>
    </section>
  )
}

function AboutPage() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">About Us</p>
        <h2>We combine strategy, design, and technology.</h2>
      </div>
      <div className="info-grid">
        <div className="info-card">
          <h3>Our Mission</h3>
          <p>
            We help businesses grow with modern websites, powerful internal tools, and dependable IT support crafted around real goals.
          </p>
        </div>
        <div className="info-card">
          <h3>Why Clients Choose Us</h3>
          <p>
            Transparent communication, thoughtful planning, and a strong focus on long-term reliability are at the heart of every project.
          </p>
        </div>
        <div className="info-card">
          <h3>What We Deliver</h3>
          <p>
            From elegant landing pages to complete business systems, we make technology practical, professional, and easy to manage.
          </p>
        </div>
      </div>
    </section>
  )
}

function ServicesPage() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Services</p>
        <h2>Solutions tailored to your goals.</h2>
      </div>
      <div className="card-grid">
        {serviceCards.map((service) => (
          <div className="info-card" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </div>
        ))}
      </div>
      <div className="info-grid" style={{ marginTop: '1rem' }}>
        <div className="info-card">
          <h3>Consultation</h3>
          <p>We begin with a clear discussion of your business needs, target audience, and technical priorities.</p>
        </div>
        <div className="info-card">
          <h3>Development</h3>
          <p>Our team turns ideas into polished digital products with strong performance and usability.</p>
        </div>
        <div className="info-card">
          <h3>Support</h3>
          <p>We stay available for updates, maintenance, and long-term growth after launch.</p>
        </div>
      </div>
    </section>
  )
}

function ProjectsPage() {
  const [formData, setFormData] = useState(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (submitted) {
      setSubmitted(false)
    }
    if (statusMessage) {
      setStatusMessage('')
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('http://localhost:5001/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to submit your request right now.')
      }

      setSubmitted(true)
      setStatusMessage(data.message)
      setFormData(emptyForm)
    } catch (error) {
      setStatusMessage(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Projects</p>
        <h2>Share your idea and we will shape it into reality.</h2>
      </div>
      <div className="project-grid">
        <form className="form-card" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input name="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            Email Address
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            Company / Brand
            <input name="company" value={formData.company} onChange={handleChange} />
          </label>
          <label>
            Project Type
            <input name="projectType" value={formData.projectType} onChange={handleChange} placeholder="Website, app, support, etc." />
          </label>
          <label>
            Project Details
            <textarea name="details" value={formData.details} onChange={handleChange} rows="4" required />
          </label>
          <button type="submit" className="button primary" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Project Details'}
          </button>

          {submitted && statusMessage && (
            <div className="success-card">
              <h3>Thank you! Your details have been received.</h3>
              <p>{statusMessage}</p>
            </div>
          )}

          {!submitted && statusMessage && (
            <div className="success-card" style={{ background: '#fff5f5', borderColor: '#f3b4b4' }}>
              <p>{statusMessage}</p>
            </div>
          )}
        </form>

        <div className="info-card">
          <h3>What we need from you</h3>
          <ul>
            <li>Your business goal</li>
            <li>Preferred timeline</li>
            <li>Design inspiration</li>
            <li>Any existing brand materials</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

function ContactPage() {
  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Contact</p>
        <h2>Let us help you build something exceptional.</h2>
      </div>
      <div className="info-grid">
        <div className="info-card">
          <h3>Email</h3>
          <p>hello@technova-it.com</p>
        </div>
        <div className="info-card">
          <h3>Phone</h3>
          <p>+91 98765 43210</p>
        </div>
        <div className="info-card">
          <h3>Office</h3>
          <p>12, Tech Avenue, Coimbatore, Tamil Nadu</p>
        </div>
        <div className="info-card">
          <h3>Support Hours</h3>
          <p>Mon–Sat: 9:00 AM to 8:00 PM</p>
        </div>
      </div>
    </section>
  )
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Layout>
  )
}

export default App

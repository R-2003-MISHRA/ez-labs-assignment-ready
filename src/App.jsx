import React, { useState, useEffect } from 'react'

const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/'

export default function App() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ loading: false, success: false, error: null })

  useEffect(() => {
    let t
    if (status.success) {
      t = setTimeout(() => setStatus(s => ({ ...s, success: false })), 3500)
    }
    return () => clearTimeout(t)
  }, [status.success])

  function validate() {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    else if (!/^\d{7,15}$/.test(form.phone.replace(/\s|[-()]/g, ''))) e.phone = 'Invalid phone (7-15 digits)'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus({ loading: false, success: false, error: null })
    const eobj = validate()
    setErrors(eobj)
    if (Object.keys(eobj).length) return

    setStatus({ loading: true, success: false, error: null })
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      if (!res.ok) {
        const text = await res.text().catch(() => '')
        throw new Error(`HTTP ${res.status} ${text}`)
      }
      await res.json()
      setStatus({ loading: false, success: true, error: null })
      setForm({ name: '', email: '', phone: '', message: '' })
      setErrors({})
    } catch (err) {
      console.error(err)
      setStatus({ loading: false, success: false, error: 'Submission failed. Please try again.' })
    }
  }

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  return (
    <div className="page">
      <header className="hero">
        <div className="hero-inner">
          <h1>EZ Labs</h1>
          <p className="sub">Creative production &amp; branding</p>
          <a href="#contact" className="cta">Contact Us</a>
        </div>
      </header>

      <main className="container">
        <section className="grid">
          <div className="left">
            <section className="about card">
              <h2>About Us</h2>
              <p>We are a creative team focused on film production, art curation, and branding.</p>
              <img src="/assets/figma-screenshot.png" alt="Figma reference" className="figma-ref"/>
            </section>

            <section className="services card">
              <h3>Services</h3>
              <div className="service-list">
                <div className="service">Film Production</div>
                <div className="service">Branding</div>
                <div className="service">Art Curation</div>
              </div>
            </section>

            <section className="portfolio card">
              <h3>Portfolio</h3>
              <p>Selected works and case studies.</p>
              <div className="thumbs">
                <div className="thumb" />
                <div className="thumb" />
                <div className="thumb" />
              </div>
            </section>
          </div>

          <aside className="contact card" id="contact">
            <h3>Contact Us</h3>
            <form onSubmit={handleSubmit} noValidate>
              <label>
                <span>Name</span>
                <input name="name" value={form.name} onChange={handleChange} />
                {errors.name && <small className="err">{errors.name}</small>}
              </label>

              <label>
                <span>Email</span>
                <input name="email" type="email" value={form.email} onChange={handleChange} />
                {errors.email && <small className="err">{errors.email}</small>}
              </label>

              <label>
                <span>Phone</span>
                <input name="phone" value={form.phone} onChange={handleChange} />
                {errors.phone && <small className="err">{errors.phone}</small>}
              </label>

              <label>
                <span>Message</span>
                <textarea name="message" rows="4" value={form.message} onChange={handleChange} />
                {errors.message && <small className="err">{errors.message}</small>}
              </label>

              <div className="form-actions">
                <button type="submit" className="btn" disabled={status.loading}>
                  {status.loading ? 'Sending...' : 'Send Message'}
                </button>
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => { setForm({ name: '', email: '', phone: '', message: '' }); setErrors({}); setStatus({ loading: false, success: false, error: null }) }}
                >
                  Reset
                </button>
              </div>
            </form>

            {status.success && <div className="toast success">Form Submitted</div>}
            {status.error && <div className="toast error">{status.error}</div>}
          </aside>
        </section>
      </main>

      <footer className="footer">
        <p>© {new Date().getFullYear()} EZ Labs</p>
      </footer>
    </div>
  )
}
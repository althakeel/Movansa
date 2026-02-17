import { useState } from 'react'
import logo from './assets/logo.png'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [error, setError] = useState('')

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')

    if (!email) {
      setError('Please enter your email')
      return
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email')
      return
    }

    setIsSubmitted(true)
    setEmail('')
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <div className="container">
      <div className="center-content">
        <div className="logo-wrapper">
          <img src={logo} alt="Logo" className="logo-img" />
        </div>

        <h1 className="main-title">Coming Soon</h1>
        
        <p className="description">
          We're working on something extraordinary. Be the first to know when we launch.
        </p>

        <form onSubmit={handleSubmit} className="subscription-form">
          <div className="input-wrapper">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="email-field"
              disabled={isSubmitted}
            />
            <button 
              type="submit" 
              className="cta-button"
              disabled={isSubmitted}
            >
              {isSubmitted ? '✓ Done' : 'Notify Me'}
            </button>
          </div>
          {error && <p className="error">{error}</p>}
          {isSubmitted && (
            <p className="success">Thanks for subscribing!</p>
          )}
        </form>

        <div className="social-section">
          <p className="social-title">Follow Us</p>
          <div className="social-buttons">
            <a href="#" className="social-btn twitter" title="Twitter">
              <span>𝕏</span>
            </a>
            <a href="#" className="social-btn facebook" title="Facebook">
              <span>f</span>
            </a>
            <a href="#" className="social-btn youtube" title="YouTube">
              <span>▶</span>
            </a>
            <a href="#" className="social-btn linkedin" title="LinkedIn">
              <span>in</span>
            </a>
          </div>
        </div>
      </div>

      <footer className="page-footer">
        <p>© 2026 Your Company. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App

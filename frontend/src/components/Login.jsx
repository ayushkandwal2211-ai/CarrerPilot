
import { useState } from 'react'

function Login({ onLogin, onNavigate }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')

    if (!email.trim() || !password.trim()) {
      setMessage('Please fill all fields.')
      return
    }

    if (!email.includes('@') || !email.includes('.')) {
      setMessage('Please enter a valid email.')
      return
    }

    if (password.length < 6) {
      setMessage('Password must have at least 6 characters.')
      return
    }

    try {
      setLoading(true)

      const response = await fetch(
        'https://carrerpilot-backend-kc1k.onrender.com/api/auth/login',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            email: email.trim(),
            password
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Login failed.')
        return
      }

      onLogin(data.user, data.token)

    } catch (error) {
      setMessage('Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="form-container">
      <h2>Welcome Back</h2>
      <p>Login to continue your career journey.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="message">{message}</p>

      <p>
        Don't have an account?{' '}
        <span onClick={() => onNavigate('signup')}>
          Sign Up
        </span>
      </p>
    </section>
  )
}

export default Login

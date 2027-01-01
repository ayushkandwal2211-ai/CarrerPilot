
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Login from './components/Login'
import Signup from './components/Signup'
import Assessment from './components/Assessment'
import Dashboard from './components/Dashboard'
import './App.css'

function App() {

  const [page, setPage] = useState(() => {
    return localStorage.getItem('careerPilotPage') || 'home'
  })

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('careerPilotUser')) || {}
    } catch {
      return {}
    }
  })

  const [authLoading, setAuthLoading] = useState(
    () => Boolean(localStorage.getItem('careerPilotToken'))
  )

  // Restore logged-in user after refresh
  useEffect(() => {
    async function restoreUser() {
      const token = localStorage.getItem('careerPilotToken')

      if (!token) {
        setPage('home')
        setAuthLoading(false)
        return
      }

      try {
        const response = await fetch(
          'https://carrerpilot-backend-kc1k.onrender.com/api/auth/me',
          {
            method: 'GET',
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          localStorage.removeItem('careerPilotToken')
          localStorage.removeItem('careerPilotUser')
          setUser({})
          setPage('home')
          return
        }

        setUser(data.user)

        if (
          data.user.education &&
          data.user.skills?.length > 0 &&
          data.user.interests?.length > 0
        ) {
          setPage('dashboard')
        } else {
          setPage('assessment')
        }

      } catch (error) {
        console.log('Unable to restore user:', error.message)
        setPage('home')
      } finally {
        setAuthLoading(false)
      }
    }

    restoreUser()
  }, [])

  // Save user details
  useEffect(() => {
    localStorage.setItem('careerPilotUser', JSON.stringify(user))
  }, [user])

  // Save current page
  useEffect(() => {
    localStorage.setItem('careerPilotPage', page)
  }, [page])

  // Login
  function handleLogin(loggedInUser, token) {
    localStorage.setItem('careerPilotToken', token)

    setUser(loggedInUser)

    if (
      loggedInUser.education &&
      loggedInUser.skills?.length > 0 &&
      loggedInUser.interests?.length > 0
    ) {
      setPage('dashboard')
    } else {
      setPage('assessment')
    }
  }

  // Signup
  function handleSignup(newUser, token) {
    localStorage.setItem('careerPilotToken', token)

    setUser(newUser)
    setPage('assessment')
  }

  // Assessment
  function handleAssessment(updatedUser) {
    setUser(updatedUser)
    setPage('dashboard')
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem('careerPilotUser')
    localStorage.removeItem('careerPilotPage')
    localStorage.removeItem('careerPilotToken')

    setUser({})
    setPage('home')
  }

  if (authLoading) {
    return <h2>Loading CareerPilot...</h2>
  }

  return (
    <>
      <Navbar onNavigate={setPage} />

      {page === 'home' && (
        <Home
          onLogin={() => setPage('login')}
          onSignup={() => setPage('signup')}
        />
      )}

      {page === 'login' && (
        <Login
          onLogin={handleLogin}
          onNavigate={setPage}
        />
      )}

      {page === 'signup' && (
        <Signup
          onSignup={handleSignup}
          onNavigate={setPage}
        />
      )}

      {page === 'assessment' && (
        <Assessment
          onSubmit={handleAssessment}
          user={user}
        />
      )}

      {page === 'dashboard' && (
        <Dashboard
          user={user}
          onNavigate={setPage}
          onLogout={handleLogout}
        />
      )}
    </>
  )
}

export default App

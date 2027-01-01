
import { useState, useEffect } from 'react'

function Dashboard({ user, onNavigate, onLogout }) {

  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const skills = user.skills || []
  const interests = user.interests || []

  useEffect(() => {

    async function getRecommendations() {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(
          'https://carrerpilot-backend-kc1k.onrender.com/api/career/recommend',
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({ skills, interests })
          }
        )

        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Something went wrong')
        }

        setRecommendations(data.recommendations)

      } catch (error) {
        setError(error.message || 'Unable to connect to backend.')
      } finally {
        setLoading(false)
      }
    }

    getRecommendations()

  }, [user])

  const bestCareer = recommendations[0]

  return (
    <section className="dashboard">

      <h1>Welcome, {user.name || user.email}!</h1>
      <p>Your personalized CareerPilot dashboard</p>

      <div className="card">
        <h2>Your Profile</h2>
        <p>Email: {user.email}</p>
        <p>Education: {user.education}</p>
      </div>

      <div className="card">
        <h2>Your Skills</h2>
        {skills.map(skill => (
          <p key={skill}>✓ {skill}</p>
        ))}
      </div>

      <div className="card">
        <h2>Your Interests</h2>
        {interests.map(interest => (
          <p key={interest}>✓ {interest}</p>
        ))}
      </div>

      {loading && (
        <div className="card">
          <p>Generating career recommendations...</p>
        </div>
      )}

      {error && (
        <div className="card">
          <p className="message">{error}</p>
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && bestCareer && (
        <>
          <div className="card">
            <h2>Career Recommendations</h2>

            {recommendations.map(item => (
              <div key={item.career} className="career-result">

                <h3>{item.career}</h3>
                <p>{item.score}% Match</p>

                <div className="progress">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>

                <p>
                  Matched Skills: {item.matchedSkills.join(', ') || 'None'}
                </p>

                <p>
                  Matched Interests: {item.matchedInterests.join(', ') || 'None'}
                </p>

              </div>
            ))}
          </div>

          <div className="card">
            <h2>Best Career Match</h2>
            <h3>{bestCareer.career}</h3>
            <h2>{bestCareer.score}% Match</h2>
          </div>

          <div className="card">
            <h2>Skill Gap Analysis</h2>

            {bestCareer.missingSkills.length > 0 ? (
              bestCareer.missingSkills.map(skill => (
                <p key={skill}>📌 {skill}</p>
              ))
            ) : (
              <p>You have all the listed skills!</p>
            )}
          </div>

          <div className="card">
            <h2>Personalized Learning Roadmap</h2>

            {bestCareer.roadmap.map((step, index) => (
              <p key={index}>
                Step {index + 1}: {step}
              </p>
            ))}
          </div>
        </>
      )}

      <button onClick={() => onNavigate('assessment')}>
        Update Assessment
      </button>

      <button onClick={onLogout}>
        Logout
      </button>

    </section>
  )
}

export default Dashboard

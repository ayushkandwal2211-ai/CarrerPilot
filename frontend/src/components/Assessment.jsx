
import { useState } from 'react'

function Assessment({ onSubmit, user }) {
  const [education, setEducation] = useState(user.education || '')
  const [skills, setSkills] = useState(user.skills || [])
  const [interests, setInterests] = useState(user.interests || [])
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const skillOptions = [
    'Programming',
    'Communication',
    'Problem Solving',
    'Design',
    'Data Analysis'
  ]

  const interestOptions = [
    'Artificial Intelligence',
    'Web Development',
    'Cyber Security',
    'Business',
    'Data Science'
  ]

  function handleCheckbox(value, list, setList) {
    if (list.includes(value)) {
      setList(list.filter(item => item !== value))
    } else {
      setList([...list, value])
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setMessage('')

    if (!education) {
      setMessage('Please select your education level.')
      return
    }

    if (skills.length === 0) {
      setMessage('Please select at least one skill.')
      return
    }

    if (interests.length === 0) {
      setMessage('Please select at least one interest.')
      return
    }

    try {
      setLoading(true)

      const token = localStorage.getItem('careerPilotToken')

      const response = await fetch(
        'https://carrerpilot-backend-kc1k.onrender.com/api/auth/assessment',
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            education,
            skills,
            interests
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.message || 'Assessment could not be saved.')
        return
      }

      onSubmit(data.user)

    } catch (error) {
      setMessage('Unable to connect to server.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="form-container assessment">
      <h2>Career Assessment</h2>
      <p>Tell us about your skills and interests.</p>

      <form onSubmit={handleSubmit}>
        <label>Education Level</label>

        <select
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          required
        >
          <option value="">Select Education</option>
          <option value="School Student">School Student</option>
          <option value="Diploma">Diploma</option>
          <option value="Undergraduate">Undergraduate</option>
          <option value="Postgraduate">Postgraduate</option>
        </select>

        <h3>Select Your Skills</h3>

        {skillOptions.map(skill => (
          <label className="option" key={skill}>
            <input
              type="checkbox"
              checked={skills.includes(skill)}
              onChange={() =>
                handleCheckbox(skill, skills, setSkills)
              }
            />
            {skill}
          </label>
        ))}

        <h3>Select Your Interests</h3>

        {interestOptions.map(interest => (
          <label className="option" key={interest}>
            <input
              type="checkbox"
              checked={interests.includes(interest)}
              onChange={() =>
                handleCheckbox(interest, interests, setInterests)
              }
            />
            {interest}
          </label>
        ))}

        <p className="message">{message}</p>

        <button type="submit" disabled={loading}>
          {loading ? 'Saving Assessment...' : 'Submit Assessment'}
        </button>
      </form>
    </section>
  )
}

export default Assessment

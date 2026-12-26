function Home({ onLogin, onSignup }) {
  return (
    <section className="home">
      <h1>Build Your Future With CareerPilot</h1>

      <p>
        Discover the right career based on your skills,
        interests and goals.
      </p>

      <button onClick={onSignup}>Get Started</button>
      <button className="secondary" onClick={onLogin}>
        Login
      </button>

      <div className="features">
        <div className="card">
          <h3>Career Guidance</h3>
          <p>Explore career options suitable for you.</p>
        </div>

        <div className="card">
          <h3>Skill Analysis</h3>
          <p>Understand your strengths and skills.</p>
        </div>

        <div className="card">
          <h3>Learning Roadmap</h3>
          <p>Plan your learning journey.</p>
        </div>
      </div>
    </section>
  )
}

export default Home
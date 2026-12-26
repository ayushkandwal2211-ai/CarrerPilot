function Navbar({ onNavigate }) {
  return (
    <nav className="navbar">
      <h2 onClick={() => onNavigate('home')}>CareerPilot</h2>

      <div>
        <button onClick={() => onNavigate('home')}>Home</button>
        <button onClick={() => onNavigate('login')}>Login</button>
        <button onClick={() => onNavigate('signup')}>Sign Up</button>
      </div>
    </nav>
  )
}

export default Navbar
import React, { useEffect, useState } from 'react'
import './po.css'

export default function Pro() {
  const [section, setSection] = useState('home')
  const [userName, setUserName] = useState('')

  // login/register controlled fields
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [regName, setRegName] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [regPass, setRegPass] = useState('')

  useEffect(() => {
    const name = localStorage.getItem('career_user_name')
    if (name) setUserName(name)
  }, [])

  function show(s) {
    setSection(s)
  }

  function loadUserInfo(name) {
    setUserName(name)
    try { localStorage.setItem('career_user_name', name) } catch (e) {}
  }

  function logout() {
    localStorage.clear()
    setUserName('')
    show('home')
  }

  function onLogin(e) {
    e.preventDefault()
    if (!loginEmail.trim() || !loginPass.trim()) {
      alert('Please enter valid login details')
      return
    }
    const name = loginEmail.split('@')[0]
    loadUserInfo(name)
    show('dashboard')
  }

  function onRegister(e) {
    e.preventDefault()
    if (!regName.trim() || !regEmail.trim() || !regPass.trim()) {
      alert('Please fill all fields!')
      return
    }
    alert('✅ Account Created Successfully!')
    loadUserInfo(regName)
    show('dashboard')
  }

  function openFeedback() {
    const user = userName || 'User'
    const fb = window.prompt(`${user}, share your feedback below:`)
    if (fb && fb.trim() !== '') {
      alert('Thank you for your feedback! 😊')
    }
  }

  const avatarLetter = userName ? userName.charAt(0).toUpperCase() : 'U'

  return (
    <div className="container">

      {/* HOME */}
      <section id="home" className={section === 'home' ? 'active' : ''}>
        <div className="logo"><div className="icon">🗺🌐</div></div>
        <h1 className="title">Career <span>Design</span></h1>
        <p className="subtitle">Discover your strengths, explore your personality, and find the perfect career path tailored just for you.</p>

        <div className="card-container">
          <div className="card"><div className="icon">💪</div><h3>Discover Strengths</h3>
            <p>Take comprehensive assessments to uncover your unique strengths and interests.</p>
          </div>
          <div className="card"><div className="icon">📊</div><h3>Get Recommendations</h3>
            <p>Receive personalized career suggestions based on your assessment results.</p>
          </div>
          <div className="card"><div className="icon">👩‍💼</div><h3>Explore Careers</h3>
            <p>Browse detailed career information including skills, salary, and growth prospects.</p>
          </div>
        </div>

        <a href="#" className="admin-login">Login Here</a>
        <button className="start-btn" onClick={() => show('form')}>Login</button>
      </section>

      {/* LOGIN */}
      <section id="form-section" className={section === 'form' ? 'active' : ''}>
        <div className="logo"><div className="icon">🌐</div></div>
        <h1 className="title">Login</h1>

        <div className="form-card">
          <form onSubmit={onLogin}>
            <label>Email Address</label>
            <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="Enter your email" required />

            <label>Password</label>
            <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="Enter password" required />

            <div className="form-buttons">
              <button type="button" className="back-btn" onClick={() => show('home')}>Back</button>
              <button type="submit" className="get-started-btn">Login</button>
            </div>

            <div className="login-section">
              <div className="or-divider">OR</div>
              <p className="register-link">Don’t have an account? <a href="#" onClick={() => show('register')}>Register</a></p>
            </div>
          </form>
        </div>
      </section>

      {/* REGISTER */}
      <section id="register-section" className={section === 'register' ? 'active' : ''}>
        <div className="logo"><div className="icon">🌐</div></div>
        <h1 className="title">Register</h1>

        <div className="form-card">
          <form onSubmit={onRegister}>
            <label>Your Name</label>
            <input type="text" value={regName} onChange={e => setRegName(e.target.value)} placeholder="Enter your full name" required />

            <label>Email Address</label>
            <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="Enter your email" required />

            <label>Password</label>
            <input type="password" value={regPass} onChange={e => setRegPass(e.target.value)} placeholder="Create a password" required />

            <div className="form-buttons">
              <button type="button" className="back-btn" onClick={() => show('form')}>Back to Login</button>
              <button type="submit" className="get-started-btn">Create Account</button>
            </div>
          </form>
        </div>
      </section>

      {/* DASHBOARD */}
      <section id="dashboard" className={section === 'dashboard' ? 'active' : ''}>
        <nav className="navbar">
          <div className="nav-left">
            <div className="logo-mini">🌐</div>
            <span className="brand">Career Compass</span>
          </div>
          <div className="nav-links">
            <button className={`nav-btn ${section === 'dashboard' ? 'active' : ''}`} onClick={() => show('dashboard')}>Dashboard</button>
            <button className={`nav-btn ${section === 'explore' ? 'active' : ''}`} onClick={() => show('explore')}>Explore Careers</button>
            <button className={`nav-btn ${section === 'results' ? 'active' : ''}`} onClick={() => show('results')}>Results</button>
          </div>
          <div className="nav-right">
            <span id="userName">{userName}</span>
            <div className="avatar" id="avatar">{avatarLetter}</div>
            <button className="logout-btn" onClick={logout}>Logout</button>
          </div>
        </nav>

        <div className="dashboard-content">
          <h2 id="welcomeText">{userName ? `Welcome, ${userName}!` : 'Welcome!'}</h2>
          <p className="subtitle">Continue your career discovery journey</p>

          <div className="progress-card">
            <h4>📈 Your Progress</h4>
            <p>0 of 3 assessments completed</p>
            <div className="progress-bar"><div className="progress" style={{width: '0%'}}></div></div>
          </div>

          <div className="assessments-section">
            <h3>Career Assessments</h3>
            <div className="assessment">
              <div><h4>❤ Career Interest Assessment</h4><p>Discover what careers match you</p><small>⏱ 10 min</small></div>
              <button className="start-assessment">Start</button>
            </div>

            <div className="assessment">
              <div><h4>🧩 Personality Profile</h4><p>Understand your work style</p><small>⏱ 15 min</small></div>
              <button className="start-assessment">Start</button>
            </div>

            <div className="assessment">
              <div><h4>⚡ Skills Evaluation</h4><p>Measure your existing abilities</p><small>⏱ 12 min</small></div>
              <button className="start-assessment">Start</button>
            </div>
          </div>

          <button className="feedback-btn" onClick={openFeedback}>Feedback</button>
        </div>
      </section>

      {/* EXPLORE CAREERS */}
      <section id="explore-careers" className={section === 'explore' ? 'active' : ''}>
        <nav className="navbar">
          <div className="nav-left"><div className="logo-mini">🌐</div><span className="brand">Career Compass</span></div>
          <div className="nav-links">
            <button className={`nav-btn ${section === 'dashboard' ? 'active' : ''}`} onClick={() => show('dashboard')}>Dashboard</button>
            <button className={`nav-btn ${section === 'explore' ? 'active' : ''}`} onClick={() => show('explore')}>Explore Careers</button>
            <button className={`nav-btn ${section === 'results' ? 'active' : ''}`} onClick={() => show('results')}>Results</button>
          </div>
          <div className="nav-right"><span id="userName2">{userName}</span><div className="avatar" id="avatar2">{avatarLetter}</div></div>
        </nav>

        <h2 className="page-title">Explore Career Paths</h2>
        <p className="subtitle">Discover detailed information about careers.</p>

        <div className="filters">
          <input type="text" placeholder="Search careers…" className="search-input" />
          <select><option>All</option></select>
          <select><option>All</option></select>
          <select><option>All</option></select>
        </div>

        <div className="career-grid">
          <div className="career-card">
            <span className="tag tech">Technology</span><span className="rating">⭐ 4.2</span>
            <h3>Software Developer</h3>
            <p>Design, develop, and maintain software applications.</p>
            <div><strong>Subscribe :</strong> 120 k<br/><strong>Growth:</strong> Very High<br/><strong>Demand:</strong> High</div>
            <button className="learn-btn">Learn More →</button>
          </div>

          <div className="career-card">
            <span className="tag design">Design</span><span className="rating">⭐ 4.1</span>
            <h3>UX Designer</h3>
            <p>Create intuitive digital product experiences.</p>
            <div><strong>Subscribe :</strong>  100 k<br/><strong>Growth:</strong> High<br/><strong>Demand:</strong> High</div>
            <button className="learn-btn">Learn More →</button>
          </div>

          <div className="career-card">
            <span className="tag analytics">Analytics</span><span className="rating">⭐ 3.9</span>
            <h3>Data Analyst</h3>
            <p>Analyze complex data to support decisions.</p>
            <div><strong>Subscribe :</strong> 95 k<br/><strong>Growth:</strong> High<br/><strong>Demand:</strong> Very High</div>
            <button className="learn-btn">Learn More →</button>
          </div>
        </div>
      </section>

      {/* RESULTS */}
      <section id="results" className={section === 'results' ? 'active' : ''}>
        <h2 className="page-title">Your Career Results</h2>
        <p className="subtitle">Complete assessments to unlock personalized career matches!</p>
        <button className="back-btn" onClick={() => show('dashboard')}>Back to Dashboard</button>
      </section>

    </div>
  )
}


import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="navbar-logo">
        Tharun<span>.</span>
      </a>

      <nav className="navbar-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#experience">Experience</a>
        <a href="#certifications">Certifications</a>
        <a href="#contact">Contact</a>
      </nav>

      <a href="#contact" className="navbar-button">
        Let's Talk
      </a>
    </header>
  )
}

export default Navbar


import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="footer-logo">
          Tharun<span>.</span>
        </a>

        <p className="footer-description">
          MERN Stack Developer passionate about building
          modern and user-friendly web applications.
        </p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-social">
          <a
            href="https://github.com/tharunbanchode1703"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:tharunbanchode.1703@gmail.com">
            Email
          </a>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Banchode Tharun Rao.
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

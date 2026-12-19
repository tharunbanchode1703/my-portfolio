import './Home.css'

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">
        <p className="home-greeting">Hello, I'm</p>

        <h1>
          Banchode Tharun Rao
        </h1>

        <h2>
          MERN Stack Developer
        </h2>

        <p className="home-description">
          I build responsive and user-friendly web applications
          using modern web technologies. I'm passionate about
          developing creative solutions and continuously
          improving my development skills.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="home-primary-btn">
            View My Projects
          </a>

          <a href="#contact" className="home-secondary-btn">
            Contact Me
          </a>
        </div>
      </div>
    </section>
  )
}

export default Home
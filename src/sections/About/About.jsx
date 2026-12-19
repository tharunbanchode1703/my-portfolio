
import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <div className="about-content">
        <p className="about-subtitle">GET TO KNOW ME</p>

        <h2>About Me</h2>

        <p className="about-description">
          I'm Banchode Tharun Rao, a passionate MERN Stack Developer
          with a Master of Computer Applications (MCA) degree.
          I enjoy building responsive, interactive, and user-friendly
          web applications.
        </p>

        <p className="about-description">
          My technical interests include frontend development,
          backend development, REST APIs, and database management.
          I have hands-on experience building projects using
          React.js and other modern web technologies.
        </p>

        <p className="about-description">
          My goal is to continuously improve my development skills
          and contribute to building meaningful real-world
          applications.
        </p>

        <div className="about-details">
          <div>
            <h3>Education</h3>
            <p>Master of Computer Applications (MCA)</p>
          </div>

          <div>
            <h3>Career Focus</h3>
            <p>MERN Stack Development</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

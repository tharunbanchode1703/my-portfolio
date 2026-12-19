
import './Experience.css'

function Experience() {
  const experiences = [
    {
      role: 'Python Intern',
      company: 'Profi Marker Pvt Ltd',
      type: 'Internship',
      description:
        'Gained practical exposure to Python programming and software development concepts. Worked on improving programming fundamentals, logical thinking, and problem-solving skills.',
      technologies: ['Python', 'Programming Fundamentals'],
    },
    {
      role: 'MERN Stack Developer - Learning & Projects',
      company: 'Self-Directed Learning',
      type: 'Professional Development',
      description:
        'Developed hands-on projects using React.js and modern web technologies. Practiced building responsive interfaces, integrating REST APIs, and implementing application functionality.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js'],
    },
  ]

  return (
    <section className="experience" id="experience">
      <div className="experience-container">
        <p className="experience-subtitle">MY JOURNEY</p>

        <h2>Experience & Development</h2>

        <p className="experience-description">
          My practical experience and continuous journey
          in software development.
        </p>

        <div className="experience-list">
          {experiences.map((experience, index) => (
            <div className="experience-card" key={index}>
              <div className="experience-card-header">
                <div>
                  <h3>{experience.role}</h3>
                  <h4>{experience.company}</h4>
                </div>

                <span className="experience-type">
                  {experience.type}
                </span>
              </div>

              <p className="experience-text">
                {experience.description}
              </p>

              <div className="experience-technologies">
                {experience.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

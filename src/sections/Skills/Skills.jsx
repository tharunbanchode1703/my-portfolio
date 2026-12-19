
import './Skills.css'

function Skills() {
  const skills = [
    {
      category: 'Frontend Development',
      items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React.js'],
    },
    {
      category: 'Backend Development',
      items: ['Node.js', 'Express.js', 'REST APIs'],
    },
    {
      category: 'Database',
      items: ['MongoDB', 'SQLite'],
    },
    {
      category: 'Tools & Technologies',
      items: ['Git', 'GitHub', 'React Router', 'Context API', 'Styled Components'],
    },
  ]

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <p className="skills-subtitle">WHAT I WORK WITH</p>

        <h2>My Technical Skills</h2>

        <p className="skills-description">
          Technologies and tools I use to build modern,
          responsive, and user-friendly web applications.
        </p>

        <div className="skills-grid">
          {skills.map((skillGroup) => (
            <div className="skill-card" key={skillGroup.category}>
              <h3>{skillGroup.category}</h3>

              <div className="skill-items">
                {skillGroup.items.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills

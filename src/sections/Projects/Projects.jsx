
import './Projects.css'

function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Jobby App',
      description:
        'A job search application where users can explore job opportunities, filter jobs by employment type and salary, search for jobs, and view detailed job descriptions with secure login.',
      technologies: ['React.js', 'JavaScript', 'CSS', 'REST APIs'],
      github: 'https://github.com/tharunbanchode1703',
    },
    {
      id: 2,
      title: 'NxtWatch',
      description:
        'A video streaming platform inspired by popular video applications, featuring video browsing, search functionality, category-based navigation, and user-friendly interfaces.',
      technologies: ['React.js', 'JavaScript', 'CSS', 'REST APIs'],
      github: 'https://github.com/tharunbanchode1703',
    },
    {
      id: 3,
      title: 'Rock Paper Scissors',
      description:
        'An interactive Rock Paper Scissors game where users play against the computer, view game results, and enjoy a simple and responsive gaming experience.',
      technologies: ['React.js', 'JavaScript', 'CSS'],
      github: 'https://github.com/tharunbanchode1703',
    },
  ]

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <p className="projects-subtitle">MY RECENT WORK</p>

        <h2>Featured Projects</h2>

        <p className="projects-description">
          Here are some projects I've developed while learning
          and exploring modern web development.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View GitHub Profile →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

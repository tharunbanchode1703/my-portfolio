
import './Certifications.css'

function Certifications() {
  const certifications = [
    {
      title: 'Static Website',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/static-website?id=DWESHRCPCV',
    },
    {
      title: 'Responsive Website',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/responsive-website?id=GQPINIFHPQ',
    },
    {
      title: 'Programming Foundations',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/programming-foundations?id=RMKGRLLQKE',
    },
    {
      title: 'Introduction to Databases',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/introduction-to-databases?id=WRMLCWENVH',
    },
    {
      title: 'Developer Foundations',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/developer-foundations?id=WDNVSBUJFC',
    },
    {
      title: 'Dynamic Web Application',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/dynamic-web-application?id=JNLEUYAJQP',
    },
    {
      title: 'JavaScript Essentials',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/javascript-essentials?id=QFOFLOJBCS',
    },
    {
      title: 'Flexbox',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/flexbox?id=PVLDTKZBWN',
    },
    {
      title: 'Node.js',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/node-js?id=DKFKMIZEDV',
    },
    {
      title: 'React.js',
      provider: 'NxtWave - CCBP',
      link: 'https://certificates.ccbp.in/intensive/react-js?id=EYTGHKKSIJ',
    },
  ]

  return (
    <section className="certifications" id="certifications">
      <div className="certifications-container">
        <p className="certifications-subtitle">
          MY ACHIEVEMENTS
        </p>

        <h2>Certifications</h2>

        <p className="certifications-description">
          My certifications and learning achievements
          in web development and programming.
        </p>

        <div className="certifications-grid">
          {certifications.map((certificate) => (
            <div
              className="certification-card"
              key={certificate.title}
            >
              <div className="certificate-icon">
                <span>🏆</span>
              </div>

              <h3>{certificate.title}</h3>

              <p>{certificate.provider}</p>

              <a
                href={certificate.link}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-link"
              >
                View Certificate →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Certifications

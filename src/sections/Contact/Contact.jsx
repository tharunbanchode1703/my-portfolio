
import './Contact.css'

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <p className="contact-subtitle">GET IN TOUCH</p>

        <h2>Let's Work Together</h2>

        <p className="contact-description">
          I'm open to opportunities as a MERN Stack Developer.
          Feel free to contact me for job opportunities,
          collaborations, or professional discussions.
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h3>Contact Information</h3>

            <div className="contact-item">
              <span>Email</span>
              <a href="mailto:tharunbanchode.1703@gmail.com">
                tharunbanchode.1703@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <span>GitHub</span>
              <a
                href="https://github.com/tharunbanchode1703"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/tharunbanchode1703
              </a>
            </div>
          </div>

          <div className="contact-form">
            <h3>Send Me a Message</h3>

            <form action="mailto:tharunbanchode.1703@gmail.com"
              method="post"
              encType="text/plain"
            >
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                required
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                required
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
              ></textarea>

              <button type="submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

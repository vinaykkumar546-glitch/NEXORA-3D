
import { useState } from 'react'
import './Contact.css'
// YOUR PUBLIC BUSINESS CONTACT DETAILS

const BUSINESS_EMAIL = ''

const WHATSAPP_NUMBER = ''

const FORM_ENDPOINT =
  'https://formspree.io/f/xrpkrkdg'


export default function Contact() {

  const [sending, setSending] = useState(false)

  const [status, setStatus] = useState({

    type: '',

    message: ''

  })


  // CONTACT FORM SUBMISSION

  async function handleSubmit(event) {

    event.preventDefault()

    if (sending) return

    const form = event.currentTarget

    const formData = new FormData(form)

    setSending(true)

    setStatus({

      type: '',

      message: ''

    })

    try {

      const response = await fetch(FORM_ENDPOINT, {

        method: 'POST',

        body: formData,

        headers: {

          Accept: 'application/json'

        }

      })

      if (response.ok) {

        setStatus({

          type: 'success',

          message:
            'Thank you! Your enquiry has been sent successfully.'

        })

        form.reset()

      } else {

        setStatus({

          type: 'error',

          message:
            'Unable to send your enquiry. Please try again.'

        })

      }

    } catch {

      setStatus({

        type: 'error',

        message:
          'Connection error. Please check your internet connection.'

      })

    } finally {

      setSending(false)

    }

  }


  // WHATSAPP CONFIGURATION

  const phone = WHATSAPP_NUMBER.replace(/\D/g, '')

  const whatsappURL = /^\d{10,15}$/.test(phone)

    ? `https://wa.me/${phone}?text=${encodeURIComponent(
        'Hello NEXORA! I would like to discuss a project.'
      )}`

    : null


  return (

    <>

      {/* CONTACT SECTION */}

      <section className="final-contact" id="contact">

        <div className="contact-intro">

          <p className="section-label">

            START A PROJECT

          </p>

          <h2>

            LET'S

            <br />

            MAKE IT

            <br />

            <span>HAPPEN.</span>

          </h2>

          <p className="contact-description">

            Have an idea worth building?

            Let's turn it into something extraordinary.

          </p>


          {BUSINESS_EMAIL.includes('@') && (

            <a

              className="contact-method"

              href={`mailto:${BUSINESS_EMAIL}`}

            >

              {BUSINESS_EMAIL} ↗

            </a>

          )}


          {whatsappURL && (

            <a

              className="contact-method"

              href={whatsappURL}

              target="_blank"

              rel="noopener noreferrer"

            >

              Chat on WhatsApp ↗

            </a>

          )}

        </div>


        {/* ENQUIRY FORM */}

        <form

          className="react-contact-form"

          action={FORM_ENDPOINT}

          method="POST"

          onSubmit={handleSubmit}

        >

          <div className="contact-fields">

            <label>

              Your Name

              <input

                type="text"

                name="name"

                placeholder="Full name"

                autoComplete="name"

                required

              />

            </label>


            <label>

              Email Address

              <input

                type="email"

                name="email"

                placeholder="Your email"

                autoComplete="email"

                required

              />

            </label>

          </div>


          <label>

            I'm Interested In

            <select

              name="service"

              defaultValue=""

              required

            >

              <option value="" disabled>

                Select a service

              </option>

              <option>Web Development</option>

              <option>UI / UX Design</option>

              <option>Brand Identity</option>

              <option>Digital Growth</option>

              <option>Other</option>

            </select>

          </label>


          <label>

            Estimated Budget

            <select name="budget" defaultValue="">

              <option value="">

                Select budget (optional)

              </option>

              <option>Below ₹5,000</option>

              <option>₹5,000 – ₹15,000</option>

              <option>₹15,000 – ₹30,000</option>

              <option>Above ₹30,000</option>

              <option>Let's Discuss</option>

            </select>

          </label>


          <label>

            Tell Us About Your Project

            <textarea

              name="message"

              rows="5"

              placeholder="Describe your idea..."

              required

            />

          </label>


          <p className="contact-privacy">

            Your information will be processed through
            Formspree and used to respond to your enquiry.

          </p>

          <button

            className="send-enquiry"

            type="submit"

            disabled={sending}

          >

            <span>

              {sending ? 'Sending...' : 'Send Enquiry'}

            </span>

            <span>↗</span>

          </button>


          {status.message && (

            <p

              className={`submission-status ${status.type}`}

              role="status"

              aria-live="polite"

            >

              {status.message}

            </p>

          )}

        </form>

      </section>


      {/* FOOTER */}

      <footer className="nexora-footer">

        <div className="footer-main">

          <div>

            <h2>NEXORA.</h2>

            <p>Digital Innovation Studio</p>

          </div>


          <div className="footer-navigation">

            <a href="#home">Home</a>

            <a href="#work">Work</a>

            <a href="#studio">Studio</a>

            <a href="#expertise">Expertise</a>

            <a href="#contact">Contact</a>

          </div>


          <div className="footer-action">

            <a href="#contact">

              Start a Project ↗

            </a>

            <a href="#home">

              Back to Top ↑

            </a>

          </div>

        </div>


        <div className="footer-bottom">

          <p>

            © {new Date().getFullYear()} NEXORA.

            All rights reserved.

          </p>

          <p>

            Crafted with purpose.

          </p>

        </div>

      </footer>


      {/* FLOATING WHATSAPP */}

      {whatsappURL && (

        <a

          className="floating-whatsapp"

          href={whatsappURL}

          target="_blank"

          rel="noopener noreferrer"

          aria-label="Contact NEXORA on WhatsApp"

        >

          WhatsApp ↗

        </a>

      )}

    </>

  )

}

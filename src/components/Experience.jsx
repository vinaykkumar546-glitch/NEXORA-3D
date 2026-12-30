
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projects = [

  {
    id: 'upi',
    name: 'UPI Shield Pro',
    category: 'Cybersecurity / Web Application',
    description:
      'A digital payment safety project designed to help users identify suspicious UPI QR codes.',
    technologies: 'HTML, CSS, JavaScript, PHP, MySQL',
    features: [
      'QR code scanning',
      'Suspicious payment link analysis',
      'Risk assessment interface',
      'Fraud reporting'
    ]
  },

  {
    id: 'attend',
    name: 'AttendX',
    category: 'Education / Application Design',
    description:
      'A student-focused application designed to simplify attendance monitoring.',
    technologies: 'Flutter, Dart',
    features: [
      'Attendance dashboard',
      'Subject-wise attendance',
      'Date-wise attendance',
      '75% attendance target'
    ]
  }

]

const services = [

  {
    title: 'Web Development',
    description:
      'Responsive, modern and interactive websites built using advanced web technologies.'
  },

  {
    title: 'UI / UX Design',
    description:
      'Intuitive digital experiences that combine usability, visual identity and creative design.'
  },

  {
    title: 'Brand Identity',
    description:
      'Distinctive visual systems that communicate the purpose and personality of your brand.'
  },

  {
    title: 'Digital Growth',
    description:
      'Website optimization, SEO and digital strategies designed to strengthen your online presence.'
  }

]

const process = [

  {
    title: 'Discover',
    text: 'Understand the problem, audience and objectives.'
  },

  {
    title: 'Design',
    text: 'Create the visual direction and user experience.'
  },

  {
    title: 'Develop',
    text: 'Build, refine and test the digital product.'
  },

  {
    title: 'Launch',
    text: 'Deploy and optimize the final experience.'
  }

]


export default function Experience() {

  const rootRef = useRef(null)
  const dialogRef = useRef(null)

  const [selected, setSelected] = useState(null)


  // SCROLL-BASED ANIMATIONS

  useEffect(() => {

    if (window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches) return

    const context = gsap.context(() => {

      gsap.utils.toArray(
        '.scroll-reveal'
      ).forEach(element => {

        gsap.from(element, {

          y: 65,

          opacity: 0,

          duration: 1.1,

          ease: 'power3.out',

          scrollTrigger: {

            trigger: element,

            start: 'top 90%',

            toggleActions: 'play none none none'

          }

        })

      })


      // IMAGE PARALLAX

      gsap.utils.toArray(
        '.project-art-inner'
      ).forEach(element => {

        gsap.fromTo(

          element,

          { yPercent: -5 },

          {

            yPercent: 5,

            ease: 'none',

            scrollTrigger: {

              trigger: element.parentElement,

              start: 'top bottom',

              end: 'bottom top',

              scrub: 1

            }

          }

        )

      })

    }, rootRef.current)

    return () => context.revert()

  }, [])


  // PROJECT DETAILS POPUP

  useEffect(() => {

    if (
      selected &&
      dialogRef.current &&
      !dialogRef.current.open
    ) {

      dialogRef.current.showModal()

    }

  }, [selected])


  return (

    <div ref={rootRef}>


      {/* SELECTED WORK */}

      <section className="immersive-work" id="work">

        <div className="work-heading scroll-reveal">

          <p className="section-label">
            SELECTED WORK
          </p>

          <h2>
            Beyond
            <br />
            <span>the expected.</span>
          </h2>

          <p>
            Exploring technology through real-world
            projects and purposeful digital experiences.
          </p>

        </div>


        {projects.map(project => (

          <article
            className="project-feature scroll-reveal"
            key={project.id}
          >

            <button

              className={`project-art ${project.id}-art`}

              type="button"

              onClick={() => setSelected(project)}

              aria-label={`View ${project.name} project`}

            >

              <div className="project-art-inner">

                {project.id === 'upi' ? (

                  <div className="upi-symbol">

                    <span>✓</span>

                  </div>

                ) : (

                  <div className="attend-symbol">

                    <div className="attendance-ring">

                      <strong>75%</strong>

                    </div>

                  </div>

                )}

                <div className="project-art-title">

                  {project.name}

                </div>

              </div>

              <span className="project-expand">

                ↗

              </span>

            </button>

            <div className="project-details">

              <div>

                <p className="project-category">

                  {project.category}

                </p>

                <h3>{project.name}</h3>

                <p className="project-summary">

                  {project.description}

                </p>

                <small className="concept-label">

                  Concept illustration

                </small>

              </div>

              <button

                type="button"

                className="view-project"

                onClick={() => setSelected(project)}

              >

                View Project ↗

              </button>

            </div>

          </article>

        ))}

      </section>


      {/* DARK IMMERSIVE STUDIO */}

      <section className="immersive-studio" id="studio">

        <div className="studio-graphic"
          aria-hidden="true">

          N.

        </div>

        <div className="studio-copy scroll-reveal">

          <p className="section-label">

            NEXORA STUDIO

          </p>

          <h2>

            The future
            <br />

            isn't found.

            <br />

            <span>It's created.</span>

          </h2>

          <p>

            We combine creative thinking, modern
            technologies and intentional design
            to build distinctive digital products.

          </p>

        </div>

      </section>


      {/* EXPANDABLE SERVICES */}

      <section
        className="immersive-services"
        id="expertise"
      >

        <div className="scroll-reveal">

          <p className="section-label">

            OUR EXPERTISE

          </p>

          <h2>Built to make<br />a difference.</h2>

        </div>

        <div className="service-accordion">

          {services.map(service => (

            <details

              key={service.title}

              className="service-item scroll-reveal"

            >

              <summary>

                <span>{service.title}</span>

                <span className="service-plus">

                  +

                </span>

              </summary>

              <p>{service.description}</p>

            </details>

          ))}

        </div>

      </section>


      {/* DEVELOPMENT PROCESS */}

      <section className="process-section" id="process">

        <div className="scroll-reveal">

          <p className="section-label">
            OUR PROCESS
          </p>

          <h2>From concept to reality.</h2>

        </div>

        <div className="process-steps">

          {process.map((step, index) => (

            <article

              key={step.title}

              className="process-step scroll-reveal"

            >

              <span className="process-number">

                0{index + 1}

              </span>

              <h3>{step.title}</h3>

              <p>{step.text}</p>

            </article>

          ))}

        </div>

      </section>


      {/* PROJECT DETAILS DIALOG */}

      <dialog

        ref={dialogRef}

        className="project-modal"

        aria-labelledby="projectTitle"

        onClose={() => setSelected(null)}

      >

        {selected && (

          <>

            <button

              type="button"

              className="modal-close"

              aria-label="Close project details"

              onClick={() => dialogRef.current.close()}

            >

              ×

            </button>

            <p className="project-category">

              {selected.category}

            </p>

            <h2 id="projectTitle">

              {selected.name}

            </h2>

            <p>{selected.description}</p>

            <h3>Project Features</h3>

            <ul>

              {selected.features.map(feature => (

                <li key={feature}>{feature}</li>

              ))}

            </ul>

            <h3>Technologies</h3>

            <p>{selected.technologies}</p>

          </>

        )}

      </dialog>

    </div>

  )

}

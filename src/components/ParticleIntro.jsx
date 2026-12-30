
import { useEffect, useRef } from 'react'

export default function ParticleIntro({ onComplete }) {

  const canvasRef = useRef(null)
  const introRef = useRef(null)
  const skipRef = useRef(null)
  const finishRef = useRef(null)

  useEffect(() => {

    // SKIP ANIMATION IF REDUCED MOTION IS ENABLED

    if (window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches) {

      onComplete(true)
      return

    }

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    if (!ctx) {

      onComplete(true)
      return

    }

    const previousOverflow =
      document.body.style.overflow

    document.body.style.overflow = 'hidden'

    skipRef.current?.focus()

    let frame
    let finishTimer
    let safetyTimer

    let finished = false

    let width = window.innerWidth
    let height = window.innerHeight

    const dpr = Math.min(
      window.devicePixelRatio || 1,
      2
    )


    // RESPONSIVE CANVAS

    function resize() {

      width = window.innerWidth
      height = window.innerHeight

      canvas.width = width * dpr
      canvas.height = height * dpr

    }

    resize()

    window.addEventListener('resize', resize)


    // GENERATE NEXORA LOGO PIXELS

    const textCanvas = document.createElement('canvas')

    textCanvas.width = 900
    textCanvas.height = 220

    const textContext = textCanvas.getContext('2d')

    textContext.font = '900 150px Arial'

    textContext.textBaseline = 'middle'

    const logoWidth =
      textContext.measureText('NEXORA.').width

    const startX = (900 - logoWidth) / 2

    textContext.fillStyle = '#080808'

    textContext.fillText(
      'NEXORA',
      startX,
      110
    )

    textContext.fillStyle = '#1647ff'

    textContext.fillText(

      '.',

      startX +
      textContext.measureText('NEXORA').width,

      110

    )

    const imageData = textContext.getImageData(
      0, 0, 900, 220
    ).data

    const particles = []

    const spacing =
      window.innerWidth < 600 ? 5 : 4


    // CREATE THOUSANDS OF PARTICLES

    for (let y = 0; y < 220; y += spacing) {

      for (let x = 0; x < 900; x += spacing) {

        const index = (y * 900 + x) * 4

        if (imageData[index + 3] < 150) {
          continue
        }

        const angle =
          Math.random() * Math.PI * 2

        const radius =
          0.3 + Math.random() * 1.2

        particles.push({

          targetX: (x - 450) / 900,

          targetY: (y - 110) / 900,

          startX: Math.cos(angle) * radius,

          startY: Math.sin(angle) * radius,

          delay: Math.random() * 0.6,

          size: 1 + Math.random(),

          color:
            imageData[index + 2] > 100
              ? '#1647ff'
              : '#080808'

        })

      }
    }


    // SMOOTH HOMEPAGE REVEAL

    function finish() {

      if (finished) return

      finished = true

      cancelAnimationFrame(frame)

      introRef.current?.classList.add(
        'intro-exit'
      )

      finishTimer = setTimeout(() => {

        document.body.style.overflow =
          previousOverflow

        onComplete(true)

      }, 600)

    }

    finishRef.current = finish


    // PARTICLE ANIMATION TIMELINE

    const startTime = performance.now()

    function animate(now) {

      if (finished) return

      const time = (now - startTime) / 1000

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      ctx.clearRect(0, 0, width, height)

      const scale = Math.min(
        width * 0.98,
        1050,
        height * 1.6
      )

      particles.forEach(particle => {

        const progress = Math.min(

          1,

          Math.max(
            0,
            (time - particle.delay) / 1.7
          )

        )

        const eased =
          1 - Math.pow(1 - progress, 3)

        const rotation =
          (1 - eased) * 2.2

        const rotatedX =

          particle.startX * Math.cos(rotation) -
          particle.startY * Math.sin(rotation)

        const rotatedY =

          particle.startX * Math.sin(rotation) +
          particle.startY * Math.cos(rotation)

        const x = width / 2 + scale * (

          rotatedX * (1 - eased) +
          particle.targetX * eased

        )

        const y = height / 2 + scale * (

          rotatedY * (1 - eased) +
          particle.targetY * eased

        )

        ctx.fillStyle = eased > 0.9
          ? particle.color
          : '#376dff'

        ctx.globalAlpha = 0.25 + eased * 0.75

        const size = Math.max(
          1.2,
          scale / 270
        )

        ctx.beginPath()

        ctx.arc(

          x,

          y,

          size * 0.5,

          0,

          Math.PI * 2

        )

        ctx.fill()

      })

      ctx.globalAlpha = 1


      // SHOW TAGLINE

      if (time > 1.9) {

        introRef.current?.classList.add(
          'logo-assembled'
        )

      }


      // REVEAL HOMEPAGE

      if (time > 3.1) {

        finish()
        return

      }

      frame = requestAnimationFrame(animate)

    }

    frame = requestAnimationFrame(animate)


    // KEYBOARD CONTROL

    function handleKey(event) {

      if (event.key === 'Escape') {

        finish()

      }

      if (event.key === 'Tab') {

        event.preventDefault()

        skipRef.current?.focus()

      }

    }

    document.addEventListener(
      'keydown',
      handleKey
    )


    // SAFETY FALLBACK

    safetyTimer = setTimeout(finish, 4500)


    // CLEANUP

    return () => {

      cancelAnimationFrame(frame)

      clearTimeout(finishTimer)

      clearTimeout(safetyTimer)

      window.removeEventListener(
        'resize',
        resize
      )

      document.removeEventListener(
        'keydown',
        handleKey
      )

      document.body.style.overflow =
        previousOverflow

      finishRef.current = null

      introRef.current?.classList.remove(
        'intro-exit',
        'logo-assembled'
      )

    }

  }, [onComplete])


  return (

    <div

      className="particle-intro"

      ref={introRef}

      role="dialog"

      aria-modal="true"

      aria-label="NEXORA opening animation"

    >

      <canvas
        ref={canvasRef}
        aria-hidden="true"
      />

      <span className="intro-tagline">

        DIGITAL INNOVATION STUDIO

      </span>

      <button

        ref={skipRef}

        className="skip-intro"

        type="button"

        onClick={() => finishRef.current?.()}

      >

        Skip Intro ↗

      </button>

    </div>

  )

}

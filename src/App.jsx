
import DesignLab from "./components/DesignLab";
import AIChat from "./components/AIChat";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from "react";

import gsap from "gsap";

import Sculpture from "./components/Sculpture";
import ParticleIntro from "./components/ParticleIntro";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

function App() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);
  const heroRef = useRef(null);

  useLayoutEffect(() => {

    if (!introFinished) return;

    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const animation = gsap.context(() => {

      gsap.from(".headline-line", {
        y: 100,
        opacity: 0,
        duration: 1.3,
        stagger: 0.15,
        ease: "power4.out"
      });

      gsap.from(".hero-bottom", {
        opacity: 0,
        y: 25,
        delay: 0.6,
        duration: 1
      });

      gsap.from(".sculpture-stage", {
        scale: 0.8,
        opacity: 0,
        duration: 1.8,
        ease: "power3.out"
      });

    }, heroRef.current);

    return () => animation.revert();

  }, [introFinished]);

  useEffect(() => {

    const handleEscape = event => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener(
      "keydown",
      handleEscape
    );

  }, []);

  const navigationLinks = [
    ["Home", "#home"],
    ["Work", "#work"],
    ["Studio", "#studio"],
    ["Expertise", "#expertise"],
    ["Process", "#process"],
    ["Design Lab", "#design-lab"],
    ["Contact", "#contact"]
  ];

  return (

    <main>

      {!introFinished && (
        <ParticleIntro
          onComplete={setIntroFinished}
        />
      )}

      {/* NAVIGATION */}

      <header className="navigation">

        <a href="#home" className="brand">
          NEXORA.
        </a>

        <nav className="desktop-navigation">

          <a href="#work">Work</a>

          <a href="#studio">Studio</a>

          <a href="#expertise">Expertise</a>

          <a href="#design-lab">Design Lab</a>

          <a href="#contact">Contact</a>

        </nav>

        <button
          className="menu-button"
          type="button"
          onClick={() => setMenuOpen(
            previous => !previous
          )}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          aria-controls={
            menuOpen ? "menuOverlay" : undefined
          }
        >

          <span></span>
          <span></span>
          <span></span>

        </button>

      </header>

      {/* EXPANDED MENU */}

      {menuOpen && (

        <nav
          className="menu-overlay"
          id="menuOverlay"
        >

          {navigationLinks.map(([name, href]) => (

            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>

          ))}

        </nav>

      )}

      {/* IMMERSIVE 3D HERO */}

      <section
        className="immersive-hero"
        id="home"
        ref={heroRef}
      >

        <Sculpture />

        <div className="hero-headline">

          <h1>

            <span className="headline-line">
              MAKE
            </span>

            <span className="headline-line">
              WHAT'S
            </span>

            <span className="headline-line blue-text">
              NEXT.
            </span>

          </h1>

        </div>

        <div className="hero-bottom">

          <p>
            Digital experiences beyond the ordinary.
          </p>

          <a href="#work" className="explore-button">
            Explore our work ↗
          </a>

        </div>

        <a
          className="scroll-arrow"
          href="#work"
          aria-label="Scroll to our work"
        >
          ↓
        </a>

      </section>

      {/* PORTFOLIO, SERVICES AND PROCESS */}

      <Experience />

      {/* DESIGN LAB */}

      <div id="design-lab" style={{ scrollMarginTop: "100px" }}>
        <DesignLab />
      </div>

      {/* CONTACT AND FOOTER */}

      <Contact />

      {/* AI CHAT ASSISTANT */}

      <AIChat />

    </main>

  );

}

export default App;

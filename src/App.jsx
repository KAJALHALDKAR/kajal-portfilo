import { useEffect, useRef, useState } from 'react'
import kajalPortrait from './assets/kajal-portrait.png'
import './App.css'

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Skills', '#expertise'],
  ['Projects', '#projects'],
  ['Certificates', '#certificates'],
  ['Journey', '#journey'],
  ['Contact', '#contact'],
]

const resumeUrl = '/kajal-haldkar-resume.pdf'
const linkedinProfileUrl = 'https://www.linkedin.com/in/kajal-haldkar-9832bb301/'
const githubProfileUrl = 'https://github.com/KAJALHALDKAR'
const jabalpurMapUrl = 'https://www.google.com/maps/search/?api=1&query=Jabalpur%2C%20Madhya%20Pradesh'

const skills = [
  'WordPress & WooCommerce',
  'HTML & CSS',
  'JavaScript',
  'React (Basic)',
  'Tailwind CSS (Learning)',
  'Canva',
  'UI/UX Design & Figma',
  'MS Excel & Google Sheets',
  'Data Entry & Documentation',
  'Git, GitHub & Vercel',
  'LocalWP, API Testing & Debugging',
  'CCNA & Networking Fundamentals',
]

const projects = [
  {
    number: '01',
    name: 'Tanot Solutions',
    category: 'Corporate website',
    description:
      'Implemented and refined a WordPress site against a React design reference, updating homepage sections, calls to action, case-study navigation and responsive layouts.',
    stack: ['WordPress', 'React reference', 'Responsive design'],
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85',
    className: 'project-image--tanot',
    liveUrl: 'https://tanotportfolio.free.je',
  },
  {
    number: '02',
    name: 'PlacementPro',
    category: 'MERN Stack',
    description:
      'A React and Express placement-preparation project with a dashboard, PDF resume uploads, backend API integration, interview preparation and study-planning features. MongoDB and AI analysis features are in development.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
    className: 'project-image--placement',
    liveUrl: 'https://placement-pro-xi.vercel.app/',
  },
  {
    number: '03',
    name: 'GlowUp Salon',
    category: 'Beauty & wellness',
    description:
      'A salon website built with React and Vite, focused on page layout, visual presentation and a deployment workflow through GitHub and Vercel.',
    stack: ['React', 'Vite', 'GitHub', 'Vercel'],
    image:
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=85',
    className: 'project-image--glowup',
    liveUrl: 'https://glowup-salon-india.vercel.app/',
  },
  {
    number: '04',
    name: 'Royal Hotel',
    category: 'Hospitality website',
    description:
      'A practice hotel website built in WordPress and published through free hosting.',
    stack: ['WordPress', 'Website publishing'],
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1200&q=85',
    className: 'project-image--hotel',
    liveUrl: 'https://grand-palms-hotel.vercel.app/',
  },
  {
    number: '05',
    name: 'Jewellery Store',
    category: 'E-commerce',
    description:
      'A practice WordPress and WooCommerce store with product setup and store-page configuration. It is not publicly hosted because suitable free hosting was unavailable.',
    stack: ['WordPress', 'WooCommerce', 'Product setup'],
    image:
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85',
    className: 'project-image--jewellery',
  },
  {
    number: '06',
    name: 'RatnSetu',
    category: 'Website testing',
    description:
      'Reviewed website pages and user-facing flows, checked site behaviour and documented issues for follow-up.',
    stack: ['Website testing', 'User flows', 'Bug reporting'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85',
    className: 'project-image--ratnsetu',
  },
]

const certificates = [
  {
    number: '01',
    title: 'Smart India Hackathon (SIH) 2024 Finalist',
    issuer: 'Smart India Hackathon',
    description: 'Selected for the SIH 2024 Grand Finale in the Software Edition.',
    file: '/certificates/smart-india-hackathon-2024.png',
    format: 'Certificate image',
  },
  {
    number: '02',
    title: 'Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    description: 'Training in networking fundamentals, including routing, switching, IP addressing and network security.',
    format: 'Training credential',
  },
  {
    number: '03',
    title: 'Telecom & Industrial Systems',
    issuer: 'BSNL Training Institute',
    description: 'Training covering broadband, fibre optics and mobile networks.',
    format: 'Training credential',
  },
]

const milestones = [
  {
    label: 'Foundation',
    title: 'Diploma to B.Tech in Computer Science',
    text: 'Completed a Diploma in CSE before pursuing B.Tech (CGPA: 8.15), building strong fundamentals in networking and programming.',
  },
  {
    label: 'Recognition',
    title: 'Smart India Hackathon Finalist & 400+ Problems',
    text: 'Selected as a finalist in SIH 2024 and solved 400+ algorithmic coding problems to sharpen logic and debugging.',
  },
  {
    label: 'Experience',
    title: 'Real-World Internships & Operations',
    text: 'Gained hands-on experience in software development, AI-enabled product testing, and data workflows across ADRS Techno, LocalSM, and Medgaraj Pharmaceuticals.',
  },
  {
    label: 'In Practice',
    title: 'Building for the Web',
    text: 'Developed and deployed full-stack MERN (PlacementPro), React (GlowUp Salon), and WordPress/WooCommerce websites.',
  },
  {
    label: 'Next Chapter',
    title: 'Open to What’s Next',
    text: 'Looking forward to collaborating on thoughtful digital experiences, web development, and product testing roles.',
  },
]

function Arrow({ diagonal = false }) {
  return (
    <span aria-hidden="true" className="arrow">
      {diagonal ? '↗' : '→'}
    </span>
  )
}

function SectionIntro({ eyebrow, title, copy, light = false }) {
  return (
    <div className={`section-intro${light ? ' section-intro--light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [expandedProject, setExpandedProject] = useState(null)
  const [openCertificate, setOpenCertificate] = useState(null)
  const certificateDialog = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 },
    )

    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const dialog = certificateDialog.current
    if (!openCertificate || !dialog) return undefined

    dialog.showModal()
    document.body.style.overflow = 'hidden'

    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = ''
    }
  }, [openCertificate])

  function handleSubmit(event) {
    event.preventDefault()
    setFormSubmitted(true)
    event.currentTarget.reset()
  }

  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Kajal Haldkar, home">
          <span className="wordmark-mark">K<span>.</span></span>
          <span className="wordmark-name">Kajal Haldkar</span>
        </a>
        <button
          className={`menu-toggle${menuOpen ? ' menu-toggle--open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={`main-nav${menuOpen ? ' main-nav--open' : ''}`} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
            Let’s talk <Arrow diagonal />
          </a>
          <a
            className="nav-resume"
            href={resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume <Arrow diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
            <div className="hero-copy">
              <div className="availability"><span /> Open to meaningful opportunities</div>
              <p className="hero-kicker">Creative web designer &amp; developer</p>
              <h1>
                Creating beautiful
                <br />
                digital experiences that
                <br />
                <em>inspire and connect.</em>
              </h1>
              <p className="hero-description">
                Hi, I’m Kajal Haldkar — a Computer Science graduate and creative web designer
                passionate about building modern, responsive and user-friendly websites. I work
                with WordPress, React, HTML, CSS and JavaScript, and explore full-stack development
                with MERN Stack. I love turning ideas into meaningful digital experiences.
              </p>
              <div className="hero-actions">
                <a className="button button--dark" href="#projects">
                  Explore my work <Arrow />
                </a>
                <a className="text-link" href="#contact">
                  Let’s connect <Arrow diagonal />
                </a>
                <a
                  className="button button--outline"
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Download Resume <Arrow diagonal />
                </a>
              </div>
              <div className="hero-location"><span>Based in Jabalpur, India</span><span>Open to opportunities</span></div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-frame">
                <img
                  src={kajalPortrait}
                  alt="Kajal Haldkar in a black-and-white plaid shirt"
                  fetchPriority="high"
                />
                <div className="image-caption">
                  <span className="caption-dot" />
                  <span>Kajal Haldkar | Web Designer &amp; Developer</span>
                </div>
              </div>
              <div className="hero-stamp" aria-hidden="true">
                <span>CREATIVE IDEAS<br />DIGITAL SOLUTIONS<br />BUILT WITH PASSION</span>
                <b>K.</b>
              </div>
              <span className="hero-index">KAJAL HALDKAR / PORTFOLIO</span>
            </div>
            <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="about section-shell" id="about">
            <div className="about-image-wrap reveal">
              <img
                src={kajalPortrait}
                alt="Kajal Haldkar"
                loading="lazy"
              />
              <span className="image-note">A little space to think, make &amp; refine.</span>
              <span className="about-image-number">01 / 04</span>
            </div>
            <div className="about-copy reveal">
              <span className="eyebrow">A BIT ABOUT ME</span>
              <h2>Curiosity drives me.<br /><em>Creativity defines my work.</em></h2>
              <p>
                I'm Kajal Haldkar, a Computer Science graduate with a passion for web design,
                development and creating meaningful digital experiences.
              </p>
              <p>
                I enjoy building modern and user-friendly websites using WordPress, HTML, CSS,
                JavaScript and React. I also have hands-on experience working with MERN Stack
                projects, website testing and office data management.
              </p>
              <p>
                From designing website layouts to developing functional web pages, I love learning
                new technologies and turning creative ideas into practical solutions.
              </p>
              <div className="about-facts">
                <div><span>01</span><b>Creative Thinker</b></div>
                <div><span>02</span><b>Passionate Learner</b></div>
                <div><span>03</span><b>Detail Oriented</b></div>
              </div>
              <div className="about-links">
                <a className="text-link" href="#journey">A little more about my journey <Arrow /></a>
                <a
                  className="text-link"
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View my resume <Arrow diagonal />
                </a>
              </div>
            </div>
        </section>

        <section className="expertise section-shell" id="expertise">
          <SectionIntro
            eyebrow="The toolkit"
            title={<>Good ideas, made<br /><em>real on the web.</em></>}
            copy="A growing set of creative and technical skills, brought together to make the internet a little more thoughtful."
          />
          <div className="skills-panel reveal">
            <div className="skills-panel-top">
              <span>MY SKILLS &amp; EXPERTISE</span>
              <span>01 — {String(skills.length).padStart(2, '0')}</span>
            </div>
            <div className="skills-grid">
              {skills.map((skill, index) => (
                <div className="skill-item" key={skill}>
                  <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
                  <span>{skill}</span>
                  <Arrow diagonal />
                </div>
              ))}
            </div>
            <p className="skills-footnote">The best work happens when the right tools meet a little curiosity.</p>
          </div>
        </section>

        <section className="projects section-shell" id="projects">
          <div className="projects-heading reveal">
            <SectionIntro
              eyebrow="Selected work"
              title={<>A few things I’ve<br /><em>put into the world.</em></>}
              copy="A selection of web projects and concepts shaped around real needs, clear ideas and considered details."
            />
            <span className="projects-side-note">A small selection<br />of recent work ↘</span>
          </div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article
                className={`project-card project-card--${index + 1} reveal`}
                key={project.name}
              >
                <div className={`project-image ${project.className}`}>
                  <img src={project.image} alt={`${project.name} website project preview`} loading="lazy" />
                  <span className="project-image-label">{project.category}</span>
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-card-content">
                  <div className="project-title-line">
                    <div><span className="project-category">{project.category}</span><h3>{project.name}</h3></div>
                    <button
                      type="button"
                      className="project-open"
                      aria-label={`${expandedProject === project.name ? 'Hide' : 'Show'} ${project.name} details`}
                      aria-expanded={expandedProject === project.name}
                      onClick={() => setExpandedProject((current) => current === project.name ? null : project.name)}
                    >
                      <Arrow diagonal />
                    </button>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-card-bottom">
                    <div className="project-tags">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="project-actions">
                      {project.liveUrl && (
                        <a
                          className="project-preview-link"
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Demo <Arrow diagonal />
                        </a>
                      )}
                      {!project.liveUrl && (
                        <span
                          className="project-preview-link project-preview-link--unavailable"
                          aria-label={`${project.name} live demo is not available`}
                        >
                          Live Demo unavailable
                        </span>
                      )}
                      <a
                        className="project-github-link"
                        href={githubProfileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        GitHub <Arrow diagonal />
                      </a>
                      <a className="project-contact-link" href="#contact">Ask about this project <Arrow /></a>
                    </div>
                  </div>
                  {expandedProject === project.name && (
                    <div className="project-details">
                      <span>PROJECT NOTE</span>
                      <p>{project.description} Interested in a live walkthrough? <a href="#contact">Let’s talk about it <Arrow diagonal /></a></p>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
          <div className="projects-footnote"><span>More in the works</span><span>Have something in mind? <a href="#contact">Let’s make it happen <Arrow diagonal /></a></span></div>
        </section>

        <section className="certificates" id="certificates">
          <div className="certificates-inner section-shell">
            <div className="certificates-heading reveal">
              <SectionIntro
                eyebrow="Learning, recognised"
                title={<>A few milestones<br /><em>worth keeping.</em></>}
                copy="A few highlights from learning, training and taking part. Select a credential to view its certificate or a short summary."
              />
              <span className="certificates-aside">A record of curiosity<br />and showing up.</span>
            </div>
            <div className="certificate-grid">
              {certificates.map((certificate) => (
                <button
                  type="button"
                  className="certificate-card reveal"
                  key={certificate.number}
                  onClick={() => setOpenCertificate(certificate)}
                  aria-haspopup="dialog"
                  aria-label={`View ${certificate.title} credential from ${certificate.issuer}`}
                >
                  <span className="certificate-preview">
                    {certificate.format === 'Certificate image' ? (
                      <img src={certificate.file} alt="" loading="lazy" />
                    ) : (
                      <span className="certificate-document" aria-hidden="true">
                        <span className="certificate-document-mark">K.</span>
                        <span className="certificate-document-label">
                          {certificate.file ? 'CERTIFICATE' : 'TRAINING CREDENTIAL'}
                        </span>
                        <span className="certificate-document-title">{certificate.title}</span>
                        <span className="certificate-document-rule" />
                        {certificate.file && (
                          <span className="certificate-document-name">Kajal Haldkar</span>
                        )}
                        <span className="certificate-document-issuer">{certificate.issuer}</span>
                      </span>
                    )}
                    <span className="certificate-open"><Arrow diagonal /></span>
                  </span>
                  <span className="certificate-card-info">
                    <span className="certificate-number">{certificate.number}</span>
                    <span className="certificate-card-copy">
                      <span className="certificate-title">{certificate.title}</span>
                      <span className="certificate-issuer">{certificate.issuer}</span>
                    </span>
                    <span className="certificate-format">{certificate.format}</span>
                  </span>
                </button>
              ))}
            </div>
            <div className="certificates-footnote">
              <span>Three credentials · One ongoing journey</span>
              <a href="#contact">Have a question? <Arrow diagonal /></a>
            </div>
          </div>
        </section>

        <section className="journey section-shell" id="journey">
          <div className="journey-heading reveal">
            <SectionIntro
              eyebrow="The journey so far"
              title={<>Still learning.<br /><em>Always becoming.</em></>}
              copy="Every project is a chance to get a little better, ask better questions and make something more useful."
            />
            <span className="journey-aside">A work in progress,<br />in the best way.</span>
          </div>
          <div className="timeline">
            {milestones.map((milestone, index) => (
              <article className="timeline-item reveal" key={milestone.label}>
                <span className="timeline-dot">{String(index + 1).padStart(2, '0')}</span>
                <div className="timeline-label">{milestone.label}</div>
                <div className="timeline-copy"><h3>{milestone.title}</h3><p>{milestone.text}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-shell">
          <div className="experience-card reveal">
            <div className="experience-symbol" aria-hidden="true">“</div>
            <div className="experience-copy">
              <span className="eyebrow">Professional experience</span>
              <h2>Learning by doing.<br /><em>Building with purpose.</em></h2>
              <p>
                I’ve gained experience across software development, data analysis and office
                operations. At ADRS Techno, I work on guided development tasks and WordPress updates;
                as a Data Analyst Intern, I support AI-enabled product workflows and testing; and at
                Medgaraj Pharmaceuticals, I handled operational records and data management.
              </p>
              <a className="text-link" href="#contact">Have a project in mind? <Arrow /></a>
            </div>
            <div className="experience-note">
              <span className="note-line" />
              <p>RatnSetu<br />Website testing &amp; user-flow reviews</p>
              <span className="note-stamp">400+ CODING<br />PROBLEMS SOLVED</span>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner section-shell">
            <div className="contact-copy reveal">
              <span className="eyebrow">Have a good one in mind?</span>
              <h2>Let’s make<br /><em>something matter.</em></h2>
              <p>
                Tell me a little about what you’re dreaming up. I’d love to hear about your next
                idea, big or small.
              </p>
              <a className="contact-email" href="mailto:kajalhaldkar5@gmail.com">
                kajalhaldkar5@gmail.com <span>↗</span>
              </a>
              <div className="social-links">
                <a href={linkedinProfileUrl} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
                <a href={githubProfileUrl} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
              </div>
            </div>
            <form className="contact-form reveal" id="contact-form" onSubmit={handleSubmit}>
              <span className="form-eyebrow">A NOTE TO KAJAL</span>
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" name="name" type="text" placeholder="How should I call you?" required />
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
              <label htmlFor="contact-message">A little about your project</label>
              <textarea id="contact-message" name="message" rows="3" placeholder="I’m all ears..." required />
              <button type="submit" className="button button--dark">
                Send your note <Arrow />
              </button>
              {formSubmitted && (
                <p className="form-feedback" role="status">
                  Thanks for your note! This portfolio demo isn’t connected to an inbox yet — please reach out via LinkedIn.
                </p>
              )}
              <p className="form-note">Demo form only: details aren’t sent or stored. Add your email or connect a form service before launch.</p>
            </form>
          </div>
          <div className="contact-bottom section-shell">
            <span>GOOD THINGS START WITH A HELLO.</span>
            <a href={jabalpurMapUrl} target="_blank" rel="noopener noreferrer">
              Jabalpur, Madhya Pradesh
            </a>
            <span>Available worldwide</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark footer-wordmark" href="#home">
          <span className="wordmark-mark">K<span>.</span></span>
          <span className="wordmark-name">Kajal Haldkar</span>
        </a>
        <p>
          <a href={jabalpurMapUrl} target="_blank" rel="noopener noreferrer">Jabalpur, Madhya Pradesh</a><br />
          Thoughtful digital experiences,<br />made with intention.
        </p>
        <nav aria-label="Footer navigation">
          <a href="#about">About</a><a href="#projects">Projects</a><a href="#certificates">Certificates</a><a href="#contact">Contact</a>
        </nav>
        <div className="footer-socials" aria-label="Social profiles">
          <a href="mailto:kajalhaldkar5@gmail.com" aria-label="Email Kajal">✉</a>
          <a href={linkedinProfileUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn profile">in</a>
          <a href={githubProfileUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile">gh</a>
        </div>
        <span className="copyright">© 2026 Kajal Haldkar</span>
      </footer>
      <dialog
        className="certificate-dialog"
        ref={certificateDialog}
        aria-label={openCertificate ? `${openCertificate.title} credential` : undefined}
        onClose={() => setOpenCertificate(null)}
        onCancel={(event) => {
          event.preventDefault()
          setOpenCertificate(null)
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpenCertificate(null)
        }}
      >
        {openCertificate && (
          <>
            <div className="certificate-dialog-header">
              <div>
                <span className="eyebrow">
                  {openCertificate.file ? 'Certificate' : 'Credential'} · {openCertificate.issuer}
                </span>
                <h2>{openCertificate.title}</h2>
              </div>
              <button
                type="button"
                className="certificate-dialog-close"
                onClick={() => setOpenCertificate(null)}
                autoFocus
                aria-label="Close certificate viewer"
              >
                ×
              </button>
            </div>
            <div
              className={`certificate-viewer${openCertificate.format === 'Certificate image' ? ' certificate-viewer--image' : ''}${!openCertificate.file ? ' certificate-viewer--details' : ''}`}
            >
              {openCertificate.file ? (
                openCertificate.format === 'Certificate image' ? (
                  <img src={openCertificate.file} alt={`${openCertificate.title} awarded to Kajal Haldkar`} />
                ) : (
                  <iframe src={openCertificate.file} title={`${openCertificate.title} certificate`} />
                )
              ) : (
                <div className="certificate-credential-summary">
                  <span className="certificate-document-mark">K.</span>
                  <p>{openCertificate.description}</p>
                </div>
              )}
            </div>
            <div className="certificate-dialog-footer">
              <span>{openCertificate.format}</span>
              {openCertificate.file && (
                <a href={openCertificate.file} target="_blank" rel="noopener noreferrer">
                  Open in new tab <Arrow diagonal />
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  )
}

export default App

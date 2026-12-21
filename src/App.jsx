import site from "./data/site.json";

function ArrowIcon() {
  return <span aria-hidden="true">↗</span>;
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="AAR Construction home">
          <span className="brand-mark">AAR</span>
          <span className="brand-name">CONSTRUCTION</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#services">What we do</a>
          <a href="#approach">Our approach</a>
          <a href="#projects">Projects</a>
        </nav>
        <a className="header-cta" href={`mailto:${site.contact.email}`}>
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span /> {site.hero.eyebrow}</p>
            <h1>{site.hero.title}</h1>
            <p className="hero-description">{site.hero.description}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">
                Explore our work <ArrowIcon />
              </a>
              <a className="text-link" href={`mailto:${site.contact.email}`}>
                Start a conversation <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className="hero-art" role="img" aria-label="Abstract architectural structure">
            <div className="art-sun" />
            <div className="art-frame frame-back" />
            <div className="art-frame frame-front" />
            <div className="art-ground" />
            <div className="art-caption">
              <span>01 / 03</span>
              <span>Made to stand the test of time</span>
            </div>
          </div>
          <div className="hero-bottom">
            <span>Thoughtful construction. Lasting impact.</span>
            <span className="scroll-cue">SCROLL TO DISCOVER <span aria-hidden="true">↓</span></span>
          </div>
        </section>

        <section className="intro section-wrap" id="approach">
          <p className="eyebrow dark-eyebrow"><span /> A better way to build</p>
          <div className="intro-content">
            <h2>{site.intro.title}</h2>
            <div className="intro-aside">
              <p>{site.intro.description}</p>
              <div className="stats">
                {site.stats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span /> What we do</p>
                <h2>Built around<br />what matters.</h2>
              </div>
              <p className="section-summary">
                From first sketch to final handover, we bring the right people and
                practical thinking to every stage.
              </p>
            </div>
            <div className="service-grid">
              {site.services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <span className="service-number">0{index + 1}</span>
                  <div className="service-icon" aria-hidden="true">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href={`mailto:${site.contact.email}`} aria-label={`Ask us about ${service.title}`}>
                    <ArrowIcon />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="project section-wrap" id="projects">
          <div className="project-visual">
            <div className="project-block block-one" />
            <div className="project-block block-two" />
            <div className="project-block block-three" />
            <span className="project-stamp">AAR<br />BUILT</span>
          </div>
          <div className="project-copy">
            <p className="eyebrow dark-eyebrow"><span /> Selected work</p>
            <p className="project-type">{site.project.category}</p>
            <h2>{site.project.title}</h2>
            <p>{site.project.description}</p>
            <a className="text-link dark-link" href={`mailto:${site.contact.email}`}>
              Discuss your project <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="contact">
          <div className="contact-inner section-wrap">
            <div>
              <p className="eyebrow"><span /> Have a project in mind?</p>
              <h2>Let&apos;s build<br />something solid.</h2>
            </div>
            <a className="button button-light" href={`mailto:${site.contact.email}`}>
              Get in touch <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">AAR</span>
          <span className="brand-name">CONSTRUCTION</span>
        </a>
        <span>{site.footer}</span>
        <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
      </footer>
    </>
  );
}

export default App;

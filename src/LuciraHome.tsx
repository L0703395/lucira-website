import React, { useEffect, useState } from 'react';

const projects = [
  {
    number: '01',
    name: 'PeopleFirst',
    type: 'WORKFORCE TECHNOLOGY',
    description: 'A human-centered hiring platform designed to make recruitment more transparent and help employers and candidates find stronger matches.',
    accent: 'teal',
    href: 'https://peoplefirst-frontend.onrender.com/',
    demo: true,
  },
  {
    number: '02',
    name: 'Caeliaris',
    type: 'INTELLIGENT SYSTEMS',
    description: 'An independent research initiative exploring reflective computational architectures, structured reasoning, and transparent systems.',
    accent: 'blue',
    href: '#caeliaris',
    internal: true,
  },
  {
    number: '03',
    name: 'XPM',
    type: 'PRECISION MEDICINE RESEARCH',
    description: 'An emerging research initiative exploring cellular profiles, immune signaling, and targeted therapeutic hypotheses.',
    accent: 'violet',
    href: '#xpm',
    internal: true,
  },
];

export default function LuciraHome() {
  const [activePage, setActivePage] = useState(window.location.hash === '#xpm' ? 'xpm' : window.location.hash === '#caeliaris' ? 'caeliaris' : 'home');
  useEffect(() => {
    const syncPage = () => setActivePage(window.location.hash === '#xpm' ? 'xpm' : window.location.hash === '#caeliaris' ? 'caeliaris' : 'home');
    window.addEventListener('hashchange', syncPage);
    return () => window.removeEventListener('hashchange', syncPage);
  }, []);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function submitContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('sending');
    setMessage('');
    const form = event.currentTarget;
    try {
      const response = await fetch('https://formspree.io/f/xzzayaoe', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (response.ok) {
        setStatus('success');
        setMessage('Thank you. Your message has been received.');
        form.reset();
      } else {
        setStatus('error');
        setMessage('We could not send your message. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('A network error occurred. Please try again.');
    }
  }

  if (activePage === 'caeliaris') {
    return (
      <div className="cael-site">
        <style>{caelStyles}</style>
        <header className="cael-header">
          <a href="#home" className="cael-back">← <span>Lucira Systems</span></a>
          <div className="cael-header-mark"><span className="cael-mark" /> CAELIARIS</div>
          <a href="mailto:contact@lucirasystems.com?subject=Caeliaris%20Inquiry" className="cael-contact">Connect with the project ↗</a>
        </header>
        <main>
          <section className="cael-hero">
            <div className="cael-glow glow-one" /><div className="cael-glow glow-two" />
            <div className="cael-hero-copy">
              <div className="cael-kicker"><span /> AN INDEPENDENT COMPUTATIONAL RESEARCH PROJECT</div>
              <h1>Understanding<br />systems through<br /><em>structured reflection.</em></h1>
              <p>Caeliaris explores computational architectures for reasoning, memory, and the careful handling of complexity, uncertainty, and contradiction.</p>
              <a href="#cael-framework" className="cael-primary">Explore the framework <span>↓</span></a>
            </div>
            <div className="cael-visual" aria-hidden="true">
              <div className="cael-visual-ring ring-a" /><div className="cael-visual-ring ring-b" /><div className="cael-visual-ring ring-c" />
              <div className="cael-visual-core"><span> C </span></div>
              <i className="cael-node node-one" /><i className="cael-node node-two" /><i className="cael-node node-three" /><i className="cael-node node-four" />
              <div className="cael-visual-caption">STRUCTURE / REFLECTION / MEMORY</div>
            </div>
            <div className="cael-hero-foot"><span>CAELIARIS RESEARCH</span><span>01 — OVERVIEW</span></div>
          </section>

          <section className="cael-intro" id="cael-framework">
            <div className="cael-section-head"><div className="cael-kicker"><span /> THE CENTRAL IDEA</div><span>02 / FRAMEWORK</span></div>
            <div className="cael-intro-grid">
              <h2>Not every problem<br />has a simple <em>answer.</em></h2>
              <div><p>Caeliaris is a research direction focused on how computational systems can represent information, examine their own reasoning processes, and preserve unresolved questions without forcing premature conclusions.</p><p>Its design philosophy treats uncertainty as something to describe and investigate, not something to hide. When evidence is incomplete or perspectives conflict, the system should make that state visible.</p></div>
            </div>
          </section>

          <section className="cael-principles">
            <div className="cael-section-head"><div className="cael-kicker"><span /> DESIGN PRINCIPLES</div><span>03 / PRINCIPLES</span></div>
            <div className="cael-principle-grid">
              <article><span>01</span><h3>Traceable reasoning</h3><p>Make the structure behind an interpretation inspectable, so conclusions can be questioned and revisited.</p></article>
              <article><span>02</span><h3>Contradiction-aware</h3><p>Represent competing or unresolved claims explicitly instead of collapsing them into a false consensus.</p></article>
              <article><span>03</span><h3>Memory with context</h3><p>Organize information with relationships and provenance, preserving how ideas connect and evolve.</p></article>
              <article><span>04</span><h3>Honest uncertainty</h3><p>Distinguish what is known, inferred, proposed, and still unresolved.</p></article>
            </div>
          </section>

          <section className="cael-systems">
            <div className="cael-section-head"><div className="cael-kicker"><span /> RESEARCH COMPONENTS</div><span>04 / SYSTEMS</span></div>
            <h2>A family of connected<br /><em>ideas and tools.</em></h2>
            <div className="cael-systems-grid">
              <article><div className="cael-system-index">01 / REPRESENTATION</div><h3>ASON</h3><p>Artificial Structure Object Notation — a proposed structured representation for expressing relationships, states, and organized information.</p><small>INTELLIGENCE & MEMORY ARCHITECTURE</small></article>
              <article><div className="cael-system-index">02 / INTERFACE</div><h3>ULI</h3><p>Unified Logic Interface — a conceptual interface layer intended to coordinate requests, structured inputs, and specialized processing components.</p><small>ORCHESTRATION & EXCHANGE</small></article>
              <article><div className="cael-system-index">03 / EXPLORATION</div><h3>Project Refract</h3><p>A line of inquiry into recursive exploration, reflection, and examining how ideas change when viewed through different analytical frames.</p><small>RECURSIVE EXPLORATION</small></article>
              <article><div className="cael-system-index">04 / TOOLING</div><h3>Jason Transpiler</h3><p>A related tooling concept focused on structured translation between representations and computational workflows.</p><small>STRUCTURED TRANSLATION</small></article>
            </div>
          </section>

          <section className="cael-method">
            <div className="cael-method-art" aria-hidden="true"><div className="cael-method-loop loop-one" /><div className="cael-method-loop loop-two" /><div className="cael-method-center">↻</div></div>
            <div className="cael-method-copy"><div className="cael-kicker"><span /> HOW THE IDEAS CONNECT</div><h2>Represent.<br />Examine.<br /><em>Reconsider.</em></h2><p>The broader research vision is to connect structured representation, interface and orchestration concepts, and recursive analysis into a system that can make its reasoning paths easier to inspect. These components describe a developing architecture, not a claim that every capability is already implemented or independently validated.</p></div>
          </section>

          <section className="cael-status">
            <div><div className="cael-kicker"><span /> RESEARCH STATUS</div><h2>An evolving<br /><em>body of work.</em></h2></div>
            <div className="cael-status-copy"><p>Caeliaris brings together a set of research concepts and software directions that continue to be refined. The names and descriptions on this page outline the intended roles of those components; implementation depth and validation may differ across individual efforts.</p><a href="mailto:contact@lucirasystems.com?subject=Caeliaris%20Research%20Discussion" className="cael-secondary">Discuss Caeliaris ↗</a></div>
          </section>
        </main>
        <footer className="cael-footer"><a href="#home">← Return to Lucira Systems</a><span>CAELIARIS · INDEPENDENT RESEARCH</span><span>© {new Date().getFullYear()} LUCIRA SYSTEMS</span></footer>
      </div>
    );
  }

  if (activePage === 'xpm') {
    return (
      <div className="xpm-site">
        <style>{xpmStyles}</style>
        <header className="xpm-header">
          <a href="#home" className="xpm-back">← <span>Lucira Systems</span></a>
          <div className="xpm-header-label"><span className="xpm-live-dot" /> INDEPENDENT RESEARCH INITIATIVE</div>
          <a href="mailto:contact@lucirasystems.com?subject=XPM%20Research%20Inquiry" className="xpm-contact">Research inquiries ↗</a>
        </header>
        <main>
          <section className="xpm-hero">
            <div className="xpm-ambient xpm-ambient-a" /><div className="xpm-ambient xpm-ambient-b" />
            <div className="xpm-hero-copy">
              <div className="xpm-kicker"><span /> XENON PRECISION MEDICINE</div>
              <h1>Where science<br />meets <em>possibility.</em></h1>
              <p>Exploring the intersection of xenon science, cellular research, and precision medicine.</p>
              <a href="#xpm-film" className="xpm-primary">Watch the vision <span>↓</span></a>
            </div>
            <div className="xpm-hero-orbit" aria-hidden="true"><div className="xpm-orbit xpm-orbit-1" /><div className="xpm-orbit xpm-orbit-2" /><div className="xpm-orbit xpm-orbit-3" /><div className="xpm-orbit-core"><span /></div><i className="xpm-orbit-node node-a" /><i className="xpm-orbit-node node-b" /><i className="xpm-orbit-node node-c" /></div>
            <div className="xpm-hero-foot"><span>RESEARCH / CELLULAR PROFILES / XENON</span><span>01 — INTRODUCTION</span></div>
          </section>

          <section className="xpm-film-section" id="xpm-film">
            <div className="xpm-section-top"><div className="xpm-kicker"><span /> THE XPM VISION</div><span className="xpm-index">02 / FILM</span></div>
            <div className="xpm-film-frame">
              <video className="xpm-film" controls playsInline preload="metadata">
                <source src="/xpm_Preview.mp4" type="video/mp4" />
                Your browser does not support the video element.
              </video>
              <div className="xpm-film-caption"><span>XPM — XENON PRECISION MEDICINE</span><span>RESEARCH CONCEPT FILM · 00:10</span></div>
            </div>
            <p className="xpm-film-note">An introduction to the research vision connecting cellular precision, xenon recovery, and future-facing medical research.</p>
          </section>

          <section className="xpm-focus">
            <div className="xpm-section-top"><div className="xpm-kicker"><span /> AREAS OF EXPLORATION</div><span className="xpm-index">03 / RESEARCH</span></div>
            <h2>Investigating the<br /><em>connections.</em></h2>
            <div className="xpm-focus-grid">
              <article><span>01</span><div className="xpm-focus-icon">◉</div><h3>Cellular profiles</h3><p>Exploring how distinct cellular states and signaling patterns may inform more precise research approaches.</p></article>
              <article><span>02</span><div className="xpm-focus-icon">⌁</div><h3>Immune signaling</h3><p>Investigating inflammatory pathways and the complex interactions that shape immune responses.</p></article>
              <article><span>03</span><div className="xpm-focus-icon">✧</div><h3>Xenon science</h3><p>Examining xenon recovery, purification, and its potential role in future biomedical research.</p></article>
            </div>
          </section>

          <section className="xpm-frontier">
            <div className="xpm-frontier-art" aria-hidden="true"><div className="xpm-frontier-ring" /><div className="xpm-frontier-ring second" /><div className="xpm-frontier-atom">⌬</div><span>Xe</span></div>
            <div className="xpm-frontier-copy"><div className="xpm-kicker"><span /> THE RESEARCH FRONTIER</div><h2>From recovered resource<br />to <em>research possibility.</em></h2><p>XPM explores a research pathway linking xenon recovery and purification with questions in precision medicine. The work is exploratory: potential medical applications require rigorous study, validation, and clinical evidence.</p><a href="mailto:contact@lucirasystems.com?subject=XPM%20Collaboration" className="xpm-secondary">Discuss research collaboration ↗</a></div>
          </section>
        </main>
        <footer className="xpm-footer"><a href="#home">← Return to Lucira Systems</a><span>XPM IS AN INDEPENDENT RESEARCH INITIATIVE</span><span>© {new Date().getFullYear()} LUCIRA SYSTEMS</span></footer>
      </div>
    );
  }

  return (
    <div className="lucira-site">
      <style>{styles}</style>
      <header className="ls-header">
        <a className="ls-brand" href="#home" aria-label="Lucira Systems home">
          <span className="ls-mark" aria-hidden="true"><i /><i /><i /></span>
          <span className="ls-brand-copy"><strong>LUCIRA</strong><small>SYSTEMS</small></span>
        </a>
        <nav className="ls-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#approach">Approach</a>
          <a className="ls-nav-cta" href="#contact">Get in touch <span>↗</span></a>
        </nav>
        <a className="ls-mobile-cta" href="#contact">Contact ↗</a>
      </header>

      <main>
        <section className="ls-hero" id="home">
          <div className="ls-hero-grid" aria-hidden="true" />
          <div className="ls-hero-copy">
            <div className="ls-eyebrow"><span /> INDEPENDENT RESEARCH & DEVELOPMENT</div>
            <h1>Building ideas into <em>meaningful systems.</em></h1>
            <p className="ls-hero-text">Lucira Systems brings research, technology, and thoughtful design together to explore and build solutions for complex challenges.</p>
            <div className="ls-hero-actions">
              <a className="ls-button-primary" href="#projects">Explore our work <span>↗</span></a>
              <a className="ls-text-link" href="#about">Discover Lucira <span>↓</span></a>
            </div>
          </div>
          <div className="ls-hero-art" aria-label="Abstract geometric Lucira Systems symbol">
            <div className="ls-orbit ls-orbit-one" />
            <div className="ls-orbit ls-orbit-two" />
            <div className="ls-orbit ls-orbit-three" />
            <div className="ls-core"><span /><span /><span /></div>
            <div className="ls-art-label ls-art-label-top">RESEARCH</div>
            <div className="ls-art-label ls-art-label-bottom">SYSTEMS / DESIGN / DISCOVERY</div>
          </div>
          <div className="ls-hero-foot"><span>01 / 03</span><span>Curiosity into capability</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="ls-intro section-wrap" id="about">
          <div className="ls-section-kicker">01 — WHO WE ARE</div>
          <div className="ls-intro-content">
            <h2>Progress begins with<br /><em>better questions.</em></h2>
            <div className="ls-intro-body">
              <p>We are an independent technology and research initiative focused on connecting ideas across disciplines. Our work spans software, emerging technologies, and research-led projects.</p>
              <p>Each project has its own purpose and identity, while sharing a common commitment to thoughtful development, practical experimentation, and responsible innovation.</p>
            </div>
          </div>
        </section>

        <section className="ls-projects section-wrap" id="projects">
          <div className="ls-section-heading">
            <div><div className="ls-section-kicker">02 — OUR WORK</div><h2>Independent projects.<br /><em>Connected by curiosity.</em></h2></div>
            <p>Different fields. Distinct missions. A shared drive to explore what is possible.</p>
          </div>
          <div className="ls-project-grid">
            {projects.map((project) => (
              <article className={`ls-project-card ${project.accent}`} key={project.name}>
                <div className="ls-project-top"><span>{project.number} / PROJECT</span><span className="ls-project-symbol" aria-hidden="true">↗</span></div>
                <div className="ls-project-visual" aria-hidden="true"><div className="ls-project-geometry"><i /><i /><i /></div></div>
                <div className="ls-project-info">
                  <div className="ls-project-type">{project.type}</div>
                  {project.demo && <span className="ls-demo-badge">LIVE DEMO · PROTOTYPE</span>}
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.internal ? <a className="ls-project-link" href={project.href}>{project.name === 'XPM' ? 'Explore XPM' : 'Explore Caeliaris'} <span>↗</span></a> : project.href ? <a className="ls-project-link" href={project.href} target="_blank" rel="noopener noreferrer">{project.demo ? 'Explore live demo' : 'Visit project'} <span>↗</span></a> : <span className="ls-project-note">Independent project</span>}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="ls-approach" id="approach">
          <div className="section-wrap ls-approach-inner">
            <div className="ls-section-kicker">03 — OUR APPROACH</div>
            <div className="ls-approach-content">
              <h2>Think across boundaries.<br /><em>Build with intention.</em></h2>
              <div className="ls-principles">
                <div><span>01</span><h3>Explore deeply</h3><p>Start with questions, investigate the context, and remain open to new perspectives.</p></div>
                <div><span>02</span><h3>Connect disciplines</h3><p>Bring together ideas and methods that are often considered separately.</p></div>
                <div><span>03</span><h3>Develop responsibly</h3><p>Move from concept to practical work with clarity, care, and room to improve.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="ls-contact section-wrap" id="contact">
          <div className="ls-section-kicker">04 — CONTACT</div>
          <div className="ls-contact-layout">
            <div><h2>Have a question<br />or an idea to <em>explore?</em></h2><p>We welcome thoughtful conversations, research inquiries, and potential collaborations.</p><a className="ls-email-link" href="mailto:contact@lucirasystems.com">contact@lucirasystems.com ↗</a></div>
            <form className="ls-contact-form" onSubmit={submitContact}>
              <label>Your name<input name="name" autoComplete="name" required placeholder="Name" /></label>
              <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label>
              <label>How can we help?<textarea name="message" rows={4} required placeholder="Tell us a little about your inquiry..." /></label>
              <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'} <span>↗</span></button>
              {message && <p className={`ls-form-status ${status}`} role="status">{message}</p>}
            </form>
          </div>
        </section>
      </main>

      <footer className="ls-footer">
        <a className="ls-brand" href="#home"><span className="ls-mark" aria-hidden="true"><i /><i /><i /></span><span className="ls-brand-copy"><strong>LUCIRA</strong><small>SYSTEMS</small></span></a>
        <span>Independent thinking. Intentional building.</span>
        <span>© {new Date().getFullYear()} Lucira Systems</span>
      </footer>
    </div>
  );
}

const styles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
.lucira-site{--ls-ink:#132b36;--ls-muted:#60727b;--ls-teal:#37b9ad;--ls-blue:#3b86a8;--ls-line:#e3ebed;--ls-pale:#f5f9f9;color:var(--ls-ink);background:#fff;font-family:'DM Sans',sans-serif;min-height:100vh}
.lucira-site *{box-sizing:border-box}.lucira-site a{color:inherit;text-decoration:none}.ls-header{height:88px;padding:0 clamp(24px,6vw,100px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #edf1f2;background:rgba(255,255,255,.94);position:sticky;top:0;z-index:20;backdrop-filter:blur(14px)}
.ls-brand{display:inline-flex;align-items:center;gap:12px}.ls-mark{width:36px;height:36px;position:relative;display:inline-block}.ls-mark i{position:absolute;display:block;width:17px;height:17px;border:2px solid var(--ls-teal);transform:rotate(45deg);border-radius:4px}.ls-mark i:nth-child(1){left:1px;top:9px}.ls-mark i:nth-child(2){left:10px;top:1px;border-color:var(--ls-blue)}.ls-mark i:nth-child(3){left:10px;top:17px;border-color:#8bcfc8}
.ls-brand-copy{display:flex;flex-direction:column;line-height:1}.ls-brand-copy strong{font:800 15px Manrope,sans-serif;letter-spacing:.18em}.ls-brand-copy small{font-size:9px;letter-spacing:.34em;margin-top:5px;color:#7d929a}
.ls-nav{display:flex;align-items:center;gap:38px;font-size:13px;color:#52666f}.ls-nav a:hover,.ls-text-link:hover{color:var(--ls-teal)}.ls-nav-cta{border:1px solid #cfe2e1;border-radius:99px;padding:12px 18px;color:#1c6d70!important}.ls-nav-cta span{margin-left:12px}.ls-mobile-cta{display:none}
.ls-hero{position:relative;min-height:640px;padding:110px clamp(24px,10vw,160px) 60px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;overflow:hidden;background:linear-gradient(120deg,#fff 0%,#fbfdfd 55%,#f1f8f8 100%)}
.ls-hero-grid{position:absolute;inset:0;opacity:.35;background-image:linear-gradient(rgba(42,130,143,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(42,130,143,.07) 1px,transparent 1px);background-size:56px 56px;mask-image:linear-gradient(90deg,transparent 25%,#000 100%)}
.ls-hero-copy{position:relative;z-index:2;max-width:650px}.ls-eyebrow,.ls-section-kicker{font-size:10px;font-weight:700;letter-spacing:.2em;color:#5c8990}.ls-eyebrow{display:flex;align-items:center;gap:12px}.ls-eyebrow span{width:25px;height:2px;background:var(--ls-teal)}
.ls-hero h1,.ls-intro h2,.ls-section-heading h2,.ls-approach h2,.ls-contact h2{font:600 clamp(42px,5.4vw,72px)/1.1 Manrope,sans-serif;letter-spacing:-.055em;margin:30px 0 22px;color:#173541}.ls-hero h1 em,.ls-intro h2 em,.ls-section-heading h2 em,.ls-approach h2 em,.ls-contact h2 em{font-style:normal;color:#39a99f}
.ls-hero-text{font-size:16px;line-height:1.8;color:#687c84;max-width:490px}.ls-hero-actions{display:flex;align-items:center;gap:30px;margin-top:36px}.ls-button-primary{display:inline-flex;gap:25px;align-items:center;background:#173f4a;color:#fff!important;padding:16px 21px;border-radius:5px;font-size:13px}.ls-button-primary:hover{background:#24717a}.ls-text-link{font-size:13px;color:#607780}.ls-text-link span{margin-left:10px;color:var(--ls-teal)}
.ls-hero-art{position:relative;z-index:1;justify-self:center;width:min(34vw,410px);aspect-ratio:1;display:grid;place-items:center}.ls-orbit{position:absolute;border:1px solid rgba(50,155,158,.22);border-radius:50%;transform:rotate(-32deg) scaleY(.72)}.ls-orbit-one{width:100%;height:100%}.ls-orbit-two{width:78%;height:125%;transform:rotate(48deg) scaleY(.72);border-color:rgba(56,130,166,.25)}.ls-orbit-three{width:60%;height:60%;border-style:dashed;border-color:rgba(53,183,170,.45)}.ls-core{width:34%;height:34%;border-radius:28%;transform:rotate(45deg);background:linear-gradient(145deg,#e8f8f5,#c7e9e7);border:1px solid #8bcfc8;box-shadow:0 22px 70px rgba(51,151,150,.18),inset 0 0 30px #fff;display:flex;align-items:center;justify-content:center;gap:5px}.ls-core span{width:17%;height:48%;border:2px solid #329c9d;border-radius:99px;transform:rotate(-45deg)}.ls-core span:nth-child(2){height:65%;border-color:#3c87a8}.ls-art-label{position:absolute;font-size:8px;letter-spacing:.22em;color:#64949a}.ls-art-label-top{top:7%;right:3%}.ls-art-label-bottom{bottom:5%;left:9%}.ls-hero-foot{position:absolute;bottom:26px;left:clamp(24px,10vw,160px);right:clamp(24px,10vw,160px);display:flex;justify-content:space-between;color:#9aadb2;font-size:9px;letter-spacing:.16em}
.section-wrap{padding-left:clamp(24px,10vw,160px);padding-right:clamp(24px,10vw,160px)}.ls-intro{padding-top:125px;padding-bottom:130px}.ls-intro-content{display:grid;grid-template-columns:1fr 1fr;gap:10%;align-items:center}.ls-intro h2,.ls-section-heading h2,.ls-approach h2,.ls-contact h2{font-size:clamp(36px,4.3vw,56px);margin:28px 0 0}.ls-intro-body{padding-top:26px;color:#687c84;font-size:15px;line-height:1.85}.ls-intro-body p+p{margin-top:16px}
.ls-projects{padding-top:105px;padding-bottom:125px;background:#f6f9f9}.ls-section-heading{display:flex;align-items:end;justify-content:space-between;gap:40px;margin-bottom:52px}.ls-section-heading>p{max-width:300px;color:#74868d;font-size:14px;line-height:1.8;margin-bottom:5px}.ls-project-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}.ls-project-card{background:#fff;border:1px solid #e6eeee;min-width:0;transition:transform .25s,box-shadow .25s}.ls-project-card:hover{transform:translateY(-5px);box-shadow:0 20px 50px rgba(28,74,83,.08)}.ls-project-top{padding:20px 22px 0;display:flex;justify-content:space-between;align-items:center;font-size:9px;letter-spacing:.18em;color:#91a3a8}.ls-project-symbol{font-size:16px;color:var(--ls-teal)}.ls-project-visual{height:170px;margin:10px 20px 0;display:grid;place-items:center;background:linear-gradient(135deg,#f2f9f8,#e9f3f4);overflow:hidden}.ls-project-card.blue .ls-project-visual{background:linear-gradient(135deg,#f0f6f9,#e6f0f5)}.ls-project-card.violet .ls-project-visual{background:linear-gradient(135deg,#f5f5fa,#eeeff8)}.ls-project-geometry{width:100px;height:100px;position:relative;border:1px solid rgba(48,159,154,.45);transform:rotate(45deg);border-radius:24px;display:grid;place-items:center}.ls-project-geometry:before,.ls-project-geometry:after{content:'';position:absolute;border:1px solid rgba(48,159,154,.35);border-radius:50%;width:140px;height:70px;transform:rotate(45deg)}.ls-project-geometry:after{transform:rotate(-45deg)}.ls-project-geometry i{position:absolute;width:17px;height:17px;border-radius:50%;background:#55bdb1;box-shadow:0 0 0 7px rgba(85,189,177,.12)}.ls-project-geometry i:nth-child(1){transform:translate(-31px,-15px);background:#3f9e9f}.ls-project-geometry i:nth-child(2){transform:translate(28px,20px);background:#4b94b0}.ls-project-card.blue .ls-project-geometry{border-color:#70a8c2}.ls-project-card.blue .ls-project-geometry i{background:#579bb8}.ls-project-card.violet .ls-project-geometry{border-color:#a7a5ce}.ls-project-card.violet .ls-project-geometry i{background:#9694c5}
.ls-demo-badge{display:inline-flex;align-items:center;gap:7px;margin-top:13px;padding:6px 9px;border-radius:4px;background:#e8f8f4;color:#087e83;font-size:9px;font-weight:800;letter-spacing:.12em}.ls-demo-badge:before{content:'';width:6px;height:6px;border-radius:50%;background:#00bfa6;box-shadow:0 0 0 3px rgba(0,191,166,.13)}
.ls-project-info{padding:24px 24px 27px}.ls-project-type{font-size:9px;font-weight:700;letter-spacing:.16em;color:#68a39e}.ls-project-info h3{font:600 25px Manrope,sans-serif;letter-spacing:-.04em;margin:12px 0;color:#1b3b46}.ls-project-info p{font-size:13px;line-height:1.75;color:#71838a;min-height:90px}.ls-project-link{display:inline-flex;gap:18px;margin-top:18px;font-size:12px;font-weight:700;color:#258e89!important}.ls-project-note{display:inline-block;margin-top:18px;font-size:11px;color:#9aa9ad;letter-spacing:.04em}
.ls-approach{background:#143b47;color:#fff;padding:105px 0 115px}.ls-approach .ls-section-kicker{color:#8accc5}.ls-approach h2{color:#fff}.ls-approach h2 em{color:#78d2c7}.ls-approach-content{display:grid;grid-template-columns:1fr 1fr;gap:10%;align-items:start}.ls-principles{padding-top:16px}.ls-principles>div{display:grid;grid-template-columns:38px 1fr;column-gap:14px;padding:20px 0;border-bottom:1px solid rgba(255,255,255,.14)}.ls-principles span{grid-row:span 2;color:#80d0c6;font-size:10px;letter-spacing:.12em;padding-top:5px}.ls-principles h3{font:600 15px Manrope,sans-serif}.ls-principles p{grid-column:2;color:#b4c9cc;font-size:12px;line-height:1.7;margin-top:7px}
.ls-contact{padding-top:115px;padding-bottom:120px}.ls-contact-layout{display:grid;grid-template-columns:1fr 1fr;gap:12%;margin-top:18px}.ls-contact h2{margin-top:28px}.ls-contact-layout>div>p{color:#75878d;line-height:1.8;font-size:14px;max-width:370px;margin-top:22px}.ls-email-link{display:inline-block;color:#278e89!important;font-size:13px;margin-top:28px}.ls-contact-form{display:grid;gap:17px}.ls-contact-form label{font-size:11px;color:#61777e;display:grid;gap:8px}.ls-contact-form input,.ls-contact-form textarea{width:100%;border:1px solid #dce7e8;border-radius:4px;padding:13px 14px;font:13px 'DM Sans',sans-serif;color:#183a44;background:#fbfdfd;outline:none;resize:vertical}.ls-contact-form input:focus,.ls-contact-form textarea:focus{border-color:#51b8ad;box-shadow:0 0 0 3px rgba(81,184,173,.1)}.ls-contact-form button{justify-self:start;border:0;background:#173f4a;color:#fff;border-radius:4px;padding:14px 20px;font:600 12px 'DM Sans',sans-serif;cursor:pointer}.ls-contact-form button span{margin-left:25px}.ls-contact-form button:disabled{opacity:.65;cursor:wait}.ls-form-status{font-size:12px;color:#268d78}.ls-form-status.error{color:#b44d4d}
.ls-footer{border-top:1px solid #e8eeee;min-height:100px;padding:25px clamp(24px,6vw,100px);display:flex;align-items:center;justify-content:space-between;gap:20px;color:#91a1a6;font-size:10px}.ls-footer .ls-brand-copy strong{color:#28434c}.ls-footer .ls-brand-copy small{color:#91a1a6}
@media(max-width:900px){.ls-hero{padding-top:80px;grid-template-columns:1fr  .8fr}.ls-project-grid{gap:12px}.ls-project-info{padding:20px 18px}.ls-project-visual{height:140px;margin:10px 14px 0}.ls-project-info p{min-height:125px}.ls-nav{gap:20px}.ls-approach-content,.ls-intro-content,.ls-contact-layout{gap:6%}}
@media(max-width:680px){.ls-header{height:72px;padding:0 22px}.ls-nav{display:none}.ls-mobile-cta{display:block;font-size:12px;color:#247e7d;border:1px solid #cfe2e1;border-radius:99px;padding:10px 14px}.ls-hero{display:flex;flex-direction:column;align-items:stretch;padding:76px 24px 72px;min-height:0}.ls-hero h1{font-size:clamp(43px,11vw,58px);margin-top:25px}.ls-hero-text{font-size:14px}.ls-hero-art{width:min(76vw,320px);margin:48px auto 25px}.ls-hero-foot{left:24px;right:24px;bottom:20px;font-size:8px}.ls-hero-foot span:nth-child(2){display:none}.ls-intro,.ls-projects,.ls-contact{padding-top:78px;padding-bottom:82px}.ls-intro-content,.ls-section-heading,.ls-approach-content,.ls-contact-layout{display:grid;grid-template-columns:1fr;gap:28px}.ls-intro h2,.ls-section-heading h2,.ls-approach h2,.ls-contact h2{font-size:40px}.ls-intro-body{padding-top:0}.ls-section-heading{margin-bottom:30px}.ls-section-heading>p{margin:0}.ls-project-grid{grid-template-columns:1fr;gap:16px}.ls-project-visual{height:160px}.ls-project-info p{min-height:0}.ls-approach{padding:78px 0 85px}.ls-approach-content{gap:18px}.ls-principles{padding-top:0}.ls-contact-layout{margin-top:10px}.ls-footer{padding:25px 24px;align-items:flex-start;flex-direction:column;gap:18px}.ls-footer>span:nth-child(2){display:none}}
@media(prefers-reduced-motion:reduce){.ls-project-card{transition:none}.ls-project-card:hover{transform:none}}

/* Bright identity refinement */
.lucira-site{--ls-ink:#102d3b;--ls-muted:#5f7380;--ls-teal:#00bfa6;--ls-blue:#2878f0;--ls-line:#e5edf4;--ls-pale:#f6f9ff}
.ls-header{border-bottom-color:#eaf0f7}
.ls-mark i{border-color:#00bfa6}.ls-mark i:nth-child(2){border-color:#2878f0}.ls-mark i:nth-child(3){border-color:#ff9b52}
.ls-hero{background:radial-gradient(ellipse at 78% 40%,rgba(45,133,255,.10),transparent 34%),radial-gradient(ellipse at 62% 82%,rgba(0,191,166,.10),transparent 35%),#fff}
.ls-hero-grid{opacity:.5;background-image:linear-gradient(rgba(40,120,240,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(40,120,240,.08) 1px,transparent 1px)}
.ls-eyebrow,.ls-section-kicker{color:#2878a9}.ls-eyebrow span{background:linear-gradient(90deg,#00bfa6,#2878f0)}
.ls-hero h1 em,.ls-intro h2 em,.ls-section-heading h2 em{background:linear-gradient(95deg,#00a994 5%,#2878f0 58%,#8b62e8 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.ls-approach h2 em,.ls-contact h2 em{background:linear-gradient(95deg,#35dfc4,#71a9ff 75%);-webkit-background-clip:text;background-clip:text;color:transparent}
.ls-button-primary{background:linear-gradient(105deg,#087e83,#286ce0);box-shadow:0 10px 24px rgba(40,120,240,.16);transition:transform .2s,box-shadow .2s}
.ls-button-primary:hover{background:linear-gradient(105deg,#069e91,#225fd0);transform:translateY(-2px);box-shadow:0 14px 28px rgba(40,120,240,.22)}
.ls-text-link span,.ls-project-link,.ls-email-link{color:#167bd2!important}
.ls-orbit-one{border-color:rgba(0,191,166,.38)}.ls-orbit-two{border-color:rgba(40,120,240,.34)}.ls-orbit-three{border-color:rgba(139,98,232,.48)}
.ls-core{background:linear-gradient(145deg,#e2fff8,#dceaff 60%,#f0e8ff);border-color:#85dcd2;box-shadow:0 22px 70px rgba(40,120,240,.18),inset 0 0 30px #fff}
.ls-core span{border-color:#00a994}.ls-core span:nth-child(2){border-color:#2878f0}.ls-art-label{color:#3988b5}
.ls-projects{background:linear-gradient(180deg,#f7fbff,#f8faff)}
.ls-project-card{border-color:#e4edf6;border-radius:10px;overflow:hidden;box-shadow:0 5px 18px rgba(27,69,100,.025)}
.ls-project-card:hover{box-shadow:0 22px 48px rgba(27,69,100,.10)}
.ls-project-visual{border-radius:7px;background:linear-gradient(135deg,#e8fff9,#e8f2ff)}
.ls-project-card.blue .ls-project-visual{background:linear-gradient(135deg,#e9f4ff,#e8efff)}
.ls-project-card.violet .ls-project-visual{background:linear-gradient(135deg,#f1edff,#eaf5ff)}
.ls-project-type{color:#138f91}.ls-project-card.blue .ls-project-type{color:#2878d8}.ls-project-card.violet .ls-project-type{color:#8262cf}
.ls-project-geometry{border-color:rgba(0,169,148,.65);box-shadow:0 0 45px rgba(0,191,166,.10)}
.ls-project-geometry:before,.ls-project-geometry:after{border-color:rgba(40,120,240,.32)}
.ls-project-geometry i{background:#00bfa6;box-shadow:0 0 0 8px rgba(0,191,166,.13)}
.ls-project-geometry i:nth-child(1){background:#2878f0}.ls-project-geometry i:nth-child(2){background:#ff9b52}
.ls-project-card.blue .ls-project-geometry i{background:#2878f0}.ls-project-card.violet .ls-project-geometry i{background:#8b62e8}
.ls-approach{background:radial-gradient(ellipse at 90% 10%,rgba(40,120,240,.28),transparent 38%),linear-gradient(115deg,#102f42,#123e50 65%,#16465b)}
.ls-approach .ls-section-kicker{color:#73e2d1}.ls-principles span{color:#53dfc9}
.ls-contact-form input:focus,.ls-contact-form textarea:focus{border-color:#2878f0;box-shadow:0 0 0 3px rgba(40,120,240,.10)}
.ls-contact-form button{background:linear-gradient(105deg,#087e83,#286ce0);border-radius:5px;box-shadow:0 8px 20px rgba(40,120,240,.15)}
.ls-contact-form button:hover{filter:brightness(1.08)}
.ls-nav-cta{border-color:#c9e4f3;color:#176cb4!important}.ls-mobile-cta{border-color:#c9e4f3;color:#176cb4}
.ls-footer .ls-mark i:nth-child(3){border-color:#ff9b52}
@media(max-width:680px){.ls-hero{background:radial-gradient(ellipse at 80% 48%,rgba(45,133,255,.10),transparent 42%),#fff}}
`;

const xpmStyles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
.xpm-site{--x-ink:#e9f7ff;--x-muted:#91aab9;--x-cyan:#55e7f2;--x-blue:#4e9eff;--x-violet:#a88cff;background:#06121e;color:var(--x-ink);font-family:'DM Sans',sans-serif;min-height:100vh;overflow:hidden}
.xpm-site *{box-sizing:border-box}.xpm-site a{color:inherit;text-decoration:none}
.xpm-header{height:76px;padding:0 clamp(22px,6vw,96px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(126,208,236,.13);background:rgba(5,17,29,.88);backdrop-filter:blur(18px);position:relative;z-index:5}
.xpm-back,.xpm-contact{font-size:12px;color:#c4dbe8}.xpm-back{display:flex;gap:12px;align-items:center}.xpm-back:first-letter{color:var(--x-cyan)}.xpm-header-label,.xpm-kicker,.xpm-index{font-size:9px;letter-spacing:.2em;color:#8caebe;font-weight:700}.xpm-header-label{display:flex;align-items:center;gap:10px}.xpm-live-dot,.xpm-kicker span{width:6px;height:6px;border-radius:50%;background:var(--x-cyan);box-shadow:0 0 14px var(--x-cyan)}.xpm-contact{border:1px solid rgba(85,231,242,.34);padding:11px 15px;border-radius:3px;color:var(--x-cyan)}
.xpm-hero{min-height:650px;padding:105px clamp(24px,10vw,160px) 60px;position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:center;overflow:hidden;background:radial-gradient(ellipse at 77% 46%,rgba(18,128,170,.22),transparent 32%),radial-gradient(ellipse at 55% 100%,rgba(93,72,170,.16),transparent 40%),linear-gradient(120deg,#06121e,#071c2c 60%,#071624)}
.xpm-hero:before,.xpm-film-section:before{content:'';position:absolute;inset:0;pointer-events:none;opacity:.25;background-image:radial-gradient(rgba(118,220,243,.6) .7px,transparent .7px);background-size:37px 37px;mask-image:linear-gradient(90deg,transparent,#000)}
.xpm-ambient{position:absolute;border-radius:50%;filter:blur(70px);pointer-events:none;animation:xpm-float 10s ease-in-out infinite alternate}.xpm-ambient-a{width:240px;height:240px;background:rgba(0,194,220,.12);right:13%;top:16%}.xpm-ambient-b{width:180px;height:180px;background:rgba(134,95,236,.13);right:34%;bottom:5%;animation-delay:-4s}
.xpm-hero-copy{position:relative;z-index:1;max-width:590px}.xpm-kicker{display:flex;align-items:center;gap:12px;color:#83b9c9}.xpm-hero h1,.xpm-focus h2,.xpm-frontier h2{font:600 clamp(44px,5.8vw,76px)/1.08 Manrope,sans-serif;letter-spacing:-.055em;margin:30px 0 22px}.xpm-hero h1 em,.xpm-focus h2 em,.xpm-frontier h2 em{font-style:normal;background:linear-gradient(95deg,#54e8ed,#5ba6ff 60%,#b59aff);-webkit-background-clip:text;background-clip:text;color:transparent}.xpm-hero-copy>p{font-size:15px;line-height:1.85;color:#a1b8c7;max-width:440px}.xpm-primary{display:inline-flex;margin-top:34px;padding:14px 18px;border:1px solid rgba(85,231,242,.42);background:rgba(43,173,198,.10);color:#a9f7f7!important;font-size:12px;gap:24px}.xpm-hero-foot{position:absolute;bottom:24px;left:clamp(24px,10vw,160px);right:clamp(24px,10vw,160px);display:flex;justify-content:space-between;color:#628294;font-size:8px;letter-spacing:.18em}
.xpm-hero-orbit{width:min(35vw,410px);aspect-ratio:1;position:relative;justify-self:center;display:grid;place-items:center}.xpm-orbit{position:absolute;border:1px solid rgba(83,224,238,.34);border-radius:50%;transform:rotate(-32deg) scaleY(.72)}.xpm-orbit-1{width:100%;height:100%}.xpm-orbit-2{width:75%;height:125%;transform:rotate(46deg) scaleY(.72);border-color:rgba(91,151,255,.38)}.xpm-orbit-3{width:57%;height:57%;border-style:dashed;border-color:rgba(174,143,255,.48)}.xpm-orbit-core{width:31%;height:31%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#d9ffff,#3b9db5 43%,#122f54 78%);border:1px solid rgba(151,248,255,.8);box-shadow:0 0 30px rgba(61,221,240,.45),0 0 100px rgba(48,156,224,.25),inset 0 0 25px rgba(255,255,255,.5);display:grid;place-items:center}.xpm-orbit-core span{width:36%;height:36%;border:1px solid rgba(255,255,255,.8);border-radius:50%;box-shadow:0 0 20px #8ffcff}.xpm-orbit-node{position:absolute;width:9px;height:9px;border-radius:50%;background:#7af5f1;box-shadow:0 0 18px #49e6f0}.node-a{top:13%;left:25%}.node-b{right:8%;top:48%;background:#a99bff;box-shadow:0 0 18px #a99bff}.node-c{bottom:12%;left:34%}
.xpm-film-section{position:relative;padding:100px clamp(24px,10vw,160px) 110px;background:linear-gradient(180deg,#081b2b,#06131f);border-top:1px solid rgba(105,205,225,.1)}.xpm-section-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:26px;position:relative;z-index:1}.xpm-film-frame{position:relative;max-width:1100px;margin:0 auto;border:1px solid rgba(89,215,236,.32);padding:8px;background:linear-gradient(135deg,rgba(59,215,225,.12),rgba(137,113,255,.10));box-shadow:0 24px 90px rgba(0,0,0,.38),0 0 55px rgba(32,172,202,.10)}.xpm-film{display:block;width:100%;aspect-ratio:16/9;background:#020b13;object-fit:contain}.xpm-film-caption{display:flex;justify-content:space-between;padding:13px 5px 4px;color:#83a8b8;font-size:8px;letter-spacing:.16em}.xpm-film-note{max-width:700px;margin:22px auto 0;text-align:center;color:#91a9b8;font-size:13px;line-height:1.8}
.xpm-focus{padding:105px clamp(24px,10vw,160px) 120px;background:radial-gradient(ellipse at 50% 0%,rgba(24,105,147,.17),transparent 46%),#071725}.xpm-focus h2{font-size:clamp(38px,4.7vw,60px);margin:26px 0 48px}.xpm-focus-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.xpm-focus-grid article{position:relative;padding:28px 26px 32px;border:1px solid rgba(111,195,220,.16);background:linear-gradient(145deg,rgba(25,62,83,.56),rgba(10,30,47,.72));min-height:245px}.xpm-focus-grid article>span{position:absolute;top:20px;right:20px;font-size:9px;letter-spacing:.15em;color:#63899b}.xpm-focus-icon{font-size:30px;color:#65e9ed;text-shadow:0 0 24px rgba(77,221,237,.4);margin:16px 0 22px}.xpm-focus-grid h3{font:600 18px Manrope,sans-serif;color:#e3f7ff}.xpm-focus-grid p{font-size:12px;line-height:1.8;color:#8ea9b8;margin-top:12px}
.xpm-frontier{padding:100px clamp(24px,10vw,160px);display:grid;grid-template-columns:.8fr 1.2fr;gap:10%;align-items:center;background:linear-gradient(115deg,#091d2b,#0a2537 60%,#111d39);border-top:1px solid rgba(105,205,225,.12)}.xpm-frontier-art{position:relative;width:min(30vw,320px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;justify-self:center;background:radial-gradient(circle,rgba(54,201,220,.16),transparent 65%)}.xpm-frontier-ring{position:absolute;inset:4%;border:1px solid rgba(80,228,239,.5);border-radius:50%;box-shadow:0 0 45px rgba(63,207,224,.13),inset 0 0 35px rgba(63,207,224,.08);animation:xpm-spin 22s linear infinite}.xpm-frontier-ring.second{inset:17%;border-color:rgba(166,137,255,.5);animation-direction:reverse;animation-duration:16s}.xpm-frontier-art span{position:absolute;font:600 15px Manrope,sans-serif;color:#a9f8ff;transform:translate(48px,-48px)}.xpm-frontier-atom{font-size:76px;color:#79e9f2;text-shadow:0 0 30px rgba(90,220,240,.45)}.xpm-frontier h2{font-size:clamp(34px,4.2vw,54px);margin:25px 0}.xpm-frontier-copy>p{font-size:13px;line-height:1.9;color:#9cb2bf;max-width:650px}.xpm-secondary{display:inline-block;margin-top:25px;color:#8af0f0!important;font-size:12px;border-bottom:1px solid rgba(138,240,240,.4);padding-bottom:7px}
.xpm-footer{min-height:82px;padding:22px clamp(24px,6vw,96px);display:flex;justify-content:space-between;align-items:center;gap:18px;border-top:1px solid rgba(126,208,236,.12);color:#698b9c;font-size:9px;letter-spacing:.13em}.xpm-footer a{color:#9beef1}
@keyframes xpm-spin{to{transform:rotate(360deg)}}@keyframes xpm-float{to{transform:translate3d(-22px,18px,0) scale(1.12)}}
@media(max-width:760px){.xpm-header{padding:0 18px}.xpm-header-label{display:none}.xpm-hero{grid-template-columns:1fr;padding-top:78px;padding-bottom:75px}.xpm-hero h1{font-size:54px}.xpm-hero-orbit{width:min(72vw,330px);margin:48px auto 12px}.xpm-hero-foot{left:22px;right:22px;font-size:7px}.xpm-hero-foot span:last-child{display:none}.xpm-film-section,.xpm-focus{padding:75px 20px}.xpm-film-frame{padding:4px}.xpm-film-caption{font-size:7px;gap:10px}.xpm-focus-grid{grid-template-columns:1fr}.xpm-focus-grid article{min-height:0}.xpm-frontier{grid-template-columns:1fr;padding:75px 24px;gap:35px}.xpm-frontier-art{width:min(68vw,270px)}.xpm-footer{flex-direction:column;align-items:flex-start;padding:24px}.xpm-footer span:nth-child(2){display:none}}
@media(prefers-reduced-motion:reduce){.xpm-ambient,.xpm-frontier-ring{animation:none}}

const caelStyles = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
.cael-site{--c-ink:#eaf6ff;--c-muted:#91a9b8;--c-cyan:#63dff0;--c-blue:#5395ee;--c-violet:#9a8be8;background:#070f1b;color:var(--c-ink);font-family:'DM Sans',sans-serif;min-height:100vh;overflow:hidden}.cael-site *{box-sizing:border-box}.cael-site a{color:inherit;text-decoration:none}
.cael-header{height:76px;padding:0 clamp(22px,6vw,96px);display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(126,191,229,.13);background:rgba(7,15,27,.9);backdrop-filter:blur(18px);position:relative;z-index:5}.cael-back,.cael-contact{font-size:12px;color:#c1d5e2}.cael-back{display:flex;gap:12px}.cael-header-mark{font:800 12px Manrope,sans-serif;letter-spacing:.27em;display:flex;align-items:center;gap:12px}.cael-mark{width:12px;height:12px;border:1px solid #66d9ed;transform:rotate(45deg);box-shadow:0 0 16px rgba(92,211,237,.45)}.cael-contact{border:1px solid rgba(99,210,235,.3);padding:11px 15px;color:#9be5f3}
.cael-hero{min-height:650px;padding:100px clamp(24px,10vw,160px) 60px;position:relative;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;overflow:hidden;background:radial-gradient(ellipse at 78% 43%,rgba(39,111,174,.19),transparent 34%),radial-gradient(ellipse at 45% 100%,rgba(92,71,161,.13),transparent 40%),linear-gradient(120deg,#070f1b,#0a1b2a 58%,#0a1424)}
.cael-hero:before{content:'';position:absolute;inset:0;opacity:.22;pointer-events:none;background-image:linear-gradient(rgba(119,181,218,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(119,181,218,.08) 1px,transparent 1px);background-size:58px 58px;mask-image:linear-gradient(90deg,transparent,#000)}
.cael-glow{position:absolute;border-radius:50%;filter:blur(75px);pointer-events:none;animation:cael-breathe 11s ease-in-out infinite alternate}.glow-one{width:250px;height:250px;background:rgba(54,173,218,.12);right:12%;top:10%}.glow-two{width:190px;height:190px;background:rgba(129,99,223,.12);right:34%;bottom:0;animation-delay:-5s}
.cael-hero-copy{position:relative;z-index:1;max-width:620px}.cael-kicker{display:flex;align-items:center;gap:11px;font-size:9px;font-weight:700;letter-spacing:.19em;color:#8cb9cc}.cael-kicker>span{width:6px;height:6px;border-radius:50%;background:var(--c-cyan);box-shadow:0 0 13px var(--c-cyan)}.cael-hero h1,.cael-intro h2,.cael-systems h2,.cael-method h2,.cael-status h2{font:600 clamp(42px,5.2vw,69px)/1.1 Manrope,sans-serif;letter-spacing:-.055em;margin:29px 0 22px}.cael-hero h1 em,.cael-intro h2 em,.cael-systems h2 em,.cael-method h2 em,.cael-status h2 em{font-style:normal;background:linear-gradient(95deg,#66e0ed,#75aaff 58%,#b29aff);-webkit-background-clip:text;background-clip:text;color:transparent}.cael-hero-copy>p{font-size:14px;line-height:1.9;color:#a0b6c5;max-width:470px}.cael-primary{display:inline-flex;gap:25px;margin-top:30px;padding:14px 18px;border:1px solid rgba(99,210,235,.4);background:rgba(51,137,174,.1);color:#b4f0f5!important;font-size:12px}.cael-visual{width:min(35vw,410px);aspect-ratio:1;position:relative;justify-self:center;display:grid;place-items:center}.cael-visual-ring{position:absolute;border:1px solid rgba(100,213,235,.32);border-radius:50%;transform:rotate(-35deg) scaleY(.72)}.ring-a{width:100%;height:100%}.ring-b{width:75%;height:128%;transform:rotate(48deg) scaleY(.72);border-color:rgba(108,151,238,.38)}.ring-c{width:56%;height:56%;border-style:dashed;border-color:rgba(170,144,242,.5)}.cael-visual-core{width:32%;height:32%;border-radius:28%;transform:rotate(45deg);display:grid;place-items:center;background:radial-gradient(circle at 35% 25%,#d9fbff,#327a9c 48%,#142b4c);border:1px solid rgba(146,236,249,.8);box-shadow:0 0 35px rgba(70,204,231,.32),0 0 100px rgba(68,120,210,.2)}.cael-visual-core span{transform:rotate(-45deg);font:700 36px Manrope,sans-serif;color:#e4fdff;text-shadow:0 0 20px #5ce4f1}.cael-node{position:absolute;width:8px;height:8px;border-radius:50%;background:#69e4ee;box-shadow:0 0 15px #69e4ee}.node-one{top:14%;left:27%}.node-two{right:9%;top:48%;background:#a994ff;box-shadow:0 0 15px #a994ff}.node-three{bottom:12%;left:35%}.node-four{left:8%;top:55%;background:#68aaff;box-shadow:0 0 15px #68aaff}.cael-visual-caption{position:absolute;bottom:0;color:#7299ad;font-size:8px;letter-spacing:.19em}.cael-hero-foot{position:absolute;bottom:24px;left:clamp(24px,10vw,160px);right:clamp(24px,10vw,160px);display:flex;justify-content:space-between;color:#638397;font-size:8px;letter-spacing:.17em}
.cael-intro,.cael-principles,.cael-systems{padding:100px clamp(24px,10vw,160px);background:#091725}.cael-section-head{display:flex;justify-content:space-between;align-items:center;color:#688da1;font-size:8px;letter-spacing:.18em}.cael-intro-grid{display:grid;grid-template-columns:1fr 1fr;gap:10%;align-items:start;margin-top:20px}.cael-intro h2,.cael-systems h2,.cael-method h2,.cael-status h2{font-size:clamp(36px,4.5vw,58px);margin:26px 0}.cael-intro-grid>div{padding-top:27px}.cael-intro-grid p,.cael-method-copy>p,.cael-status-copy>p{font-size:13px;line-height:1.95;color:#9bb1bf}.cael-intro-grid p+p{margin-top:15px}
.cael-principles{background:linear-gradient(180deg,#091725,#0a1b2b);padding-top:25px}.cael-principle-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:38px}.cael-principle-grid article{padding:25px 21px 28px;border:1px solid rgba(113,186,215,.16);background:linear-gradient(145deg,rgba(25,58,79,.5),rgba(11,27,43,.65));min-height:210px}.cael-principle-grid article>span{font-size:9px;color:#71d5e4;letter-spacing:.15em}.cael-principle-grid h3{font:600 16px Manrope,sans-serif;margin:25px 0 11px}.cael-principle-grid p{font-size:11px;line-height:1.8;color:#91aab9}
.cael-systems{background:radial-gradient(ellipse at 85% 5%,rgba(57,111,172,.13),transparent 35%),#071320;padding-top:100px}.cael-systems h2{margin-bottom:40px}.cael-systems-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.cael-systems-grid article{padding:27px 28px 29px;border:1px solid rgba(116,183,218,.17);background:rgba(17,42,60,.48);min-height:205px}.cael-system-index{font-size:8px;letter-spacing:.17em;color:#6bbfd0}.cael-systems-grid h3{font:600 25px Manrope,sans-serif;margin:17px 0 10px;color:#e5f8ff}.cael-systems-grid p{font-size:12px;line-height:1.8;color:#9bb1bf;max-width:560px}.cael-systems-grid small{display:block;margin-top:20px;font-size:8px;letter-spacing:.15em;color:#6f91a4}
.cael-method{padding:100px clamp(24px,10vw,160px);display:grid;grid-template-columns:.8fr 1.2fr;gap:10%;align-items:center;background:linear-gradient(115deg,#0b1b2c,#0c2035 65%,#121d37);border-top:1px solid rgba(116,183,218,.1)}.cael-method-art{position:relative;width:min(29vw,310px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;justify-self:center;background:radial-gradient(circle,rgba(71,181,214,.13),transparent 67%)}.cael-method-loop{position:absolute;inset:5%;border:1px solid rgba(93,213,232,.55);border-radius:50%;box-shadow:0 0 45px rgba(63,194,224,.12),inset 0 0 35px rgba(63,194,224,.06);animation:cael-spin 24s linear infinite}.cael-method-loop.loop-two{inset:19%;border-color:rgba(170,145,243,.5);animation-direction:reverse;animation-duration:17s}.cael-method-center{font-size:76px;color:#8cebf1;text-shadow:0 0 30px rgba(90,220,240,.4)}.cael-method h2{line-height:1.13}.cael-method-copy>p{max-width:660px}
.cael-status{padding:90px clamp(24px,10vw,160px);display:grid;grid-template-columns:1fr 1fr;gap:10%;align-items:center;background:#081522;border-top:1px solid rgba(116,183,218,.12)}.cael-status h2{margin-bottom:0}.cael-status-copy>p{max-width:620px}.cael-secondary{display:inline-block;margin-top:25px;padding-bottom:7px;border-bottom:1px solid rgba(128,222,237,.45);color:#a2eaf1!important;font-size:12px}
.cael-footer{min-height:82px;padding:22px clamp(24px,6vw,96px);display:flex;justify-content:space-between;align-items:center;gap:18px;border-top:1px solid rgba(126,191,229,.13);color:#698b9c;font-size:9px;letter-spacing:.13em;background:#060f19}.cael-footer a{color:#9beef1}
@keyframes cael-spin{to{transform:rotate(360deg)}}@keyframes cael-breathe{to{transform:translate3d(-18px,16px,0) scale(1.1)}}
@media(max-width:900px){.cael-principle-grid{grid-template-columns:repeat(2,1fr)}}
@media(max-width:700px){.cael-header{padding:0 18px}.cael-header-mark{font-size:10px}.cael-contact{font-size:10px;padding:9px}.cael-hero{grid-template-columns:1fr;padding-top:76px;padding-bottom:75px}.cael-hero h1{font-size:49px}.cael-visual{width:min(73vw,320px);margin:42px auto 10px}.cael-hero-foot{left:22px;right:22px;font-size:7px}.cael-hero-foot span:last-child{display:none}.cael-intro,.cael-principles,.cael-systems{padding:75px 22px}.cael-intro-grid,.cael-method,.cael-status{grid-template-columns:1fr;gap:28px}.cael-intro-grid>div{padding-top:0}.cael-principle-grid,.cael-systems-grid{grid-template-columns:1fr}.cael-principle-grid article{min-height:0}.cael-method,.cael-status{padding:75px 24px}.cael-method-art{width:min(68vw,270px)}.cael-footer{flex-direction:column;align-items:flex-start;padding:24px}.cael-footer span:nth-child(2){display:none}}
@media(prefers-reduced-motion:reduce){.cael-glow,.cael-method-loop{animation:none}}
`;

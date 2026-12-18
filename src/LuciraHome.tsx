import React, { useState } from 'react';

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
    description: 'An independent research and development project exploring intelligent systems, computational frameworks, and transparent software architecture.',
    accent: 'blue',
    href: 'https://www.caeliaris.com',
  },
  {
    number: '03',
    name: 'XPM',
    type: 'PRECISION MEDICINE RESEARCH',
    description: 'An emerging research initiative exploring cellular profiles, immune signaling, and targeted therapeutic hypotheses.',
    accent: 'violet',
  },
];

export default function LuciraHome() {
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
                  {project.href ? <a className="ls-project-link" href={project.href} target="_blank" rel="noopener noreferrer">{project.demo ? 'Explore live demo' : 'Visit project'} <span>↗</span></a> : <span className="ls-project-note">Independent project</span>}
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
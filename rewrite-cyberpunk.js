const fs = require('fs');
let html = fs.readFileSync('theme-cyberpunk.html', 'utf8');

// 1. Replace CSS
const newCSS = `  :root {
    --bg: #050510;
    --text: #00ffcc;
    --text-dim: #008888;
    --accent: #ff00ff;
    --accent2: #00ffcc;
    --accent3: #ffff00;
    --border: #ff00ff;
    --surface: #0a0a1a;
  }
  @import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');
  
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'VT323', monospace;
    font-size: 1.2rem;
    overflow-x: hidden;
    line-height: 1.5;
    background-image: 
      linear-gradient(rgba(0, 255, 204, 0.05) 1px, transparent 1px),
      linear-gradient(90deg, rgba(0, 255, 204, 0.05) 1px, transparent 1px);
    background-size: 30px 30px;
    text-shadow: 0 0 5px var(--text);
  }
  body::after { content: ''; position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: rgba(0,0,0,0.1); pointer-events: none; z-index: 9999; box-shadow: inset 0 0 100px rgba(255, 0, 255, 0.1); }
  
  ::selection { background: var(--accent); color: #000; }
  
  /* Layout */
  .container { max-width: 1000px; margin: 0 auto; padding: 0 2rem; }
  
  /* Nav */
  nav {
    display: flex; justify-content: space-between; align-items: center;
    padding: 1.5rem 2rem; border-bottom: 2px solid var(--accent);
    background: rgba(5,5,16,0.9); position: sticky; top: 0; z-index: 100;
    backdrop-filter: blur(5px);
  }
  .nav-logo { font-size: 2.5rem; color: var(--accent); text-shadow: 2px 2px 0 var(--accent3); }
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a { text-decoration: none; color: var(--text); font-size: 1.4rem; transition: color 0.3s; }
  .nav-links a:hover { color: var(--accent); text-shadow: 0 0 10px var(--accent); }
  
  /* Hero */
  #hero { padding: 6rem 0; border-bottom: 2px dashed var(--text-dim); }
  .hero-tag { font-size: 1.5rem; color: var(--accent3); margin-bottom: 1rem; }
  .hero-tag::before { content: '>_ '; }
  .hero-name { font-size: 6rem; line-height: 1; margin-bottom: 2rem; color: #fff; text-shadow: 3px 3px 0 var(--accent), -3px -3px 0 var(--accent2); text-transform: uppercase; }
  .hero-desc { font-size: 1.5rem; color: var(--text); max-width: 800px; margin-bottom: 3rem; background: rgba(0,255,204,0.1); padding: 1.5rem; border-left: 5px solid var(--accent); }
  .btn-primary { display: inline-block; padding: 1rem 2rem; background: transparent; color: var(--accent); text-decoration: none; font-size: 1.5rem; border: 2px solid var(--accent); box-shadow: 4px 4px 0 var(--accent2); transition: all 0.2s; text-transform: uppercase;}
  .btn-primary:hover { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--accent2); background: rgba(255,0,255,0.2); }
  
  /* Sections */
  section { padding: 5rem 0; border-bottom: 2px dashed var(--text-dim); }
  .section-title { font-size: 3.5rem; margin-bottom: 3rem; color: var(--accent2); border-bottom: 2px solid var(--accent2); display: inline-block; padding-right: 2rem;}
  .section-title::after { content: ' .exe'; color: var(--accent); }
  
  /* About & Stats */
  .about-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 3rem; }
  .about-text { font-size: 1.4rem; }
  .about-text p { margin-bottom: 1.5rem; }
  .stat-card { padding: 1.5rem; background: var(--surface); border: 1px solid var(--accent); box-shadow: 4px 4px 0 var(--accent3); margin-bottom: 1rem; text-align: right; }
  .stat-number { font-size: 3.5rem; color: var(--accent); line-height: 1; }
  .stat-label { font-size: 1.2rem; color: var(--text); text-transform: uppercase; }
  
  /* Skills */
  .skills-grid { display: flex; flex-wrap: wrap; gap: 1rem; }
  .skill-chip { padding: 0.8rem 1.5rem; background: transparent; border: 1px solid var(--text); color: var(--text); font-size: 1.3rem; text-transform: uppercase; transition: all 0.2s; }
  .skill-chip:hover { background: var(--text); color: var(--bg); box-shadow: 0 0 15px var(--text); }
  
  /* Experience */
  .timeline { padding-left: 2rem; border-left: 2px dashed var(--text-dim); }
  .exp-card { margin-bottom: 3rem; position: relative; background: var(--surface); border: 1px solid var(--text-dim); padding: 2rem; box-shadow: inset 0 0 20px rgba(0,255,204,0.1); }
  .exp-card::before { content: '[+]'; position: absolute; left: -3.5rem; top: 0; color: var(--accent); font-size: 1.5rem; background: var(--bg); padding: 0.2rem; }
  .exp-role { font-size: 2.2rem; color: var(--accent3); margin-bottom: 0.5rem; }
  .exp-company { font-size: 1.5rem; color: var(--accent); margin-bottom: 1rem; }
  .exp-period { font-size: 1.2rem; color: var(--text-dim); margin-bottom: 1rem; }
  .exp-points { list-style: none; margin-left: 1rem; }
  .exp-points li { margin-bottom: 0.5rem; color: var(--text); }
  .exp-points li::before { content: '> '; color: var(--accent); }
  
  /* Projects */
  .projects-grid { display: flex; flex-direction: column; gap: 3rem; }
  .project-card { padding: 2.5rem; background: var(--surface); border: 2px solid var(--border); position: relative; box-shadow: -8px 8px 0 var(--text-dim); }
  .project-num { font-size: 4rem; position: absolute; top: 1rem; right: 1rem; color: rgba(255,0,255,0.2); }
  .project-title { font-size: 2.5rem; color: var(--accent2); margin-bottom: 1rem; }
  .project-desc { font-size: 1.4rem; color: var(--text); margin-bottom: 1.5rem; }
  .tag { display: inline-block; padding: 0.2rem 0.8rem; background: transparent; border: 1px dotted var(--accent3); color: var(--accent3); font-size: 1.1rem; margin-right: 0.5rem; margin-bottom: 0.5rem; text-transform: uppercase; }
  
  /* Contact */
  #contact { text-align: left; padding: 6rem 0; }
  .contact-title { font-size: 4rem; color: var(--accent); margin-bottom: 1rem; }
  .contact-title::before { content: 'SYSTEM.CONNECT() '; color: var(--text-dim); font-size: 2rem; display: block; }
  .contact-sub { font-size: 1.5rem; color: var(--text); margin-bottom: 3rem; }
  .contact-links { display: flex; flex-wrap: wrap; gap: 1.5rem; }
  .contact-link { padding: 1rem 2rem; background: var(--accent); color: var(--bg); text-decoration: none; font-size: 1.5rem; font-weight: bold; text-transform: uppercase; box-shadow: 4px 4px 0 var(--accent3); transition: all 0.2s; }
  .contact-link:hover { transform: translate(2px, 2px); box-shadow: 2px 2px 0 var(--accent3); background: var(--accent2); }
  
  footer { text-align: center; padding: 2rem; background: var(--bg); border-top: 2px dashed var(--border); font-size: 1.2rem; color: var(--text-dim); text-transform: uppercase; }
  @media(max-width: 900px) {
    .about-grid { grid-template-columns: 1fr; }
    .hero-name { font-size: 4rem; }
    .nav-links { display: none; }
  }`;

html = html.replace(/<style>[\s\S]*?<\/style>/, '<style>\n' + newCSS + '\n</style>');

// 2. Replace HTML Body Structure
const newBody = `  <nav>
    <div class="nav-logo" id="nav-logo">SD_SYS</div>
    <ul class="nav-links">
      <li><a href="#about">/ABOUT</a></li>
      <li><a href="#skills">/SKILLS</a></li>
      <li><a href="#experience">/EXP</a></li>
      <li><a href="#projects">/PROJECTS</a></li>
      <li><a href="#contact">/CONNECT</a></li>
    </ul>
  </nav>

  <section id="hero">
    <div class="container">
      <div class="hero-tag" id="hero-tagline-el">STATUS: ONLINE</div>
      <h1 class="hero-name">
        <span id="hero-firstName-el">Sahil</span><br>
        <span id="hero-lastName-el">Dhiman</span>
      </h1>
      <p class="hero-desc" id="hero-desc-el"></p>
      <a href="#projects" class="btn-primary" id="hero-cta1">EXECUTE_PROJECTS</a>
    </div>
  </section>

  <section id="about">
    <div class="container">
      <h2 class="section-title">SYS_INFO</h2>
      <div class="about-grid">
        <div class="about-text" id="about-text-el"></div>
        <div class="about-stats-grid" id="about-stats-el"></div>
      </div>
    </div>
  </section>

  <section id="skills">
    <div class="container">
      <h2 class="section-title">MODULES_LOADED</h2>
      <div class="skills-grid" id="skills-grid-el"></div>
    </div>
  </section>

  <section id="experience">
    <div class="container">
      <h2 class="section-title">OPERATIONAL_HISTORY</h2>
      <div class="timeline" id="timeline-el"></div>
    </div>
  </section>

  <section id="projects">
    <div class="container">
      <h2 class="section-title">EXECUTABLES</h2>
      <div class="projects-grid" id="managed-projects-el"></div>
    </div>
  </section>

  <section id="contact">
    <div class="container">
      <h2 class="contact-title" id="contact-title-el">INITIATE HANDSHAKE</h2>
      <p class="contact-sub" id="contact-sub-el">Ping me on the network to open a secure channel.</p>
      <div class="contact-links" id="contact-links-el"></div>
    </div>
  </section>

  <footer>
    <p>Sahil Dhiman © 2025 // TERMINAL END</p>
  </footer>`;

html = html.replace(/<body>[\s\S]*?<script>/, '<body>\n' + newBody + '\n\n<script>');

fs.writeFileSync('theme-cyberpunk.html', html);
console.log('Cyberpunk Theme updated successfully!');

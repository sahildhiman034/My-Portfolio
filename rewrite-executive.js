const fs = require('fs');
let html = fs.readFileSync('theme-executive.html', 'utf8');

// 1. Replace CSS
const newCSS = `  :root {
    --bg: #f8f9fa;
    --text: #1a1d20;
    --text-dim: #4a5568;
    --accent: #0052cc;
    --accent2: #003d99;
    --accent3: #172b4d;
    --border: #e2e8f0;
    --surface: #ffffff;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    overflow-x: hidden;
    line-height: 1.6;
  }
  ::selection { background: var(--accent); color: #fff; }
  
  /* Layout */
  .container { max-width: 1200px; margin: 0 auto; padding: 0 2rem; }
  
  /* Nav */
  nav {
    display: flex; justify-content: space-between; align-items: center;
    padding: 2rem; border-bottom: 1px solid var(--border);
    background: var(--surface); position: sticky; top: 0; z-index: 100;
  }
  .nav-logo { font-size: 1.5rem; font-weight: 800; letter-spacing: -0.05em; color: var(--accent3); }
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a { text-decoration: none; color: var(--text-dim); font-weight: 500; font-size: 0.95rem; transition: color 0.3s; }
  .nav-links a:hover { color: var(--accent); }
  
  /* Hero */
  #hero { padding: 8rem 0; border-bottom: 1px solid var(--border); background: var(--surface); }
  .hero-tag { font-size: 0.85rem; font-weight: 600; text-transform: uppercase; color: var(--accent); margin-bottom: 1.5rem; letter-spacing: 0.1em; }
  .hero-name { font-size: 5rem; font-weight: 800; line-height: 1.1; margin-bottom: 2rem; letter-spacing: -0.04em; color: var(--accent3); }
  .hero-name span { color: var(--accent); }
  .hero-desc { font-size: 1.25rem; color: var(--text-dim); max-width: 800px; margin-bottom: 3rem; }
  .btn-primary { display: inline-block; padding: 1rem 2rem; background: var(--accent); color: #fff; text-decoration: none; font-weight: 600; border-radius: 4px; transition: background 0.3s; }
  .btn-primary:hover { background: var(--accent2); }
  
  /* Sections */
  section { padding: 6rem 0; border-bottom: 1px solid var(--border); }
  .section-title { font-size: 3rem; font-weight: 800; margin-bottom: 3rem; letter-spacing: -0.03em; color: var(--accent3); }
  
  /* About & Stats */
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; }
  .about-text { font-size: 1.1rem; color: var(--text-dim); }
  .about-text p { margin-bottom: 1.5rem; }
  .stat-card { padding: 2rem; background: var(--surface); border: 1px solid var(--border); border-radius: 4px; box-shadow: 0 4px 6px rgba(0,0,0,0.02); }
  .stat-number { font-size: 3rem; font-weight: 800; color: var(--accent); margin-bottom: 0.5rem; line-height: 1; }
  .stat-label { font-size: 0.9rem; font-weight: 600; color: var(--text-dim); text-transform: uppercase; letter-spacing: 0.05em; }
  
  /* Skills */
  .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1rem; }
  .skill-chip { padding: 1.5rem; background: var(--surface); border: 1px solid var(--border); display: flex; align-items: center; gap: 1rem; font-weight: 600; font-size: 1.1rem; border-radius: 4px; }
  
  /* Experience */
  .timeline { border-left: 2px solid var(--border); padding-left: 3rem; position: relative; }
  .exp-card { margin-bottom: 4rem; position: relative; }
  .exp-card::before { content: ''; position: absolute; left: -3.4rem; top: 0; width: 12px; height: 12px; background: var(--accent); border-radius: 50%; }
  .exp-role { font-size: 1.5rem; font-weight: 800; color: var(--accent3); margin-bottom: 0.5rem; }
  .exp-company { font-size: 1.1rem; color: var(--accent); font-weight: 600; margin-bottom: 1rem; display: flex; justify-content: space-between; align-items: center;}
  .exp-period { font-size: 0.9rem; color: var(--text-dim); background: #f1f5f9; padding: 0.2rem 0.6rem; border-radius: 4px; }
  .exp-points { list-style: none; }
  .exp-points li { margin-bottom: 0.5rem; color: var(--text-dim); padding-left: 1.5rem; position: relative; }
  .exp-points li::before { content: '—'; position: absolute; left: 0; color: var(--accent); font-weight: bold; }
  
  /* Projects */
  .projects-grid { display: grid; grid-template-columns: 1fr; gap: 3rem; }
  .project-card { display: grid; grid-template-columns: 1fr 2fr; gap: 3rem; padding: 3rem; background: var(--surface); border: 1px solid var(--border); border-radius: 4px; align-items: start; }
  .project-num { font-size: 5rem; font-weight: 800; color: var(--border); line-height: 1; }
  .project-title { font-size: 2rem; font-weight: 800; color: var(--accent3); margin-bottom: 1rem; }
  .project-desc { font-size: 1.1rem; color: var(--text-dim); margin-bottom: 2rem; }
  .tag { display: inline-block; padding: 0.4rem 1rem; background: #f1f5f9; border: 1px solid var(--border); border-radius: 100px; font-size: 0.85rem; font-weight: 600; color: var(--text-dim); margin-right: 0.5rem; margin-bottom: 0.5rem; }
  
  /* Contact */
  #contact { text-align: center; padding: 8rem 0; background: var(--accent3); color: #fff; }
  .contact-title { font-size: 4rem; color: #fff; margin-bottom: 1.5rem; }
  .contact-sub { font-size: 1.25rem; color: rgba(255,255,255,0.7); margin-bottom: 3rem; }
  .contact-links { display: flex; justify-content: center; gap: 1.5rem; }
  .contact-link { padding: 1rem 2.5rem; background: #fff; color: var(--accent3); font-weight: 700; text-decoration: none; border-radius: 4px; transition: background 0.3s; }
  .contact-link:hover { background: var(--accent); color: #fff; }
  
  footer { text-align: center; padding: 2rem; background: var(--surface); border-top: 1px solid var(--border); font-size: 0.9rem; color: var(--text-dim); }
  @media(max-width: 900px) {
    .about-grid, .project-card { grid-template-columns: 1fr; }
    .hero-name { font-size: 3.5rem; }
    .nav-links { display: none; }
  }`;

html = html.replace(/<style>[\s\S]*?<\/style>/, '<style>\n' + newCSS + '\n</style>');

// 2. Replace HTML Body Structure
const newBody = `  <nav>
    <div class="nav-logo" id="nav-logo">SD.</div>
    <ul class="nav-links">
      <li><a href="#about">About</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#experience">Experience</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>

  <section id="hero">
    <div class="container">
      <div class="hero-tag" id="hero-tagline-el">Available for opportunities</div>
      <h1 class="hero-name">
        <span id="hero-firstName-el" style="color:var(--text)">Sahil</span><br>
        <span id="hero-lastName-el">Dhiman.</span>
      </h1>
      <p class="hero-desc" id="hero-desc-el"></p>
      <a href="#projects" class="btn-primary" id="hero-cta1">View Projects</a>
    </div>
  </section>

  <section id="about">
    <div class="container">
      <h2 class="section-title">Executive Summary</h2>
      <div class="about-grid">
        <div class="about-text" id="about-text-el"></div>
        <div class="about-stats-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:1.5rem;" id="about-stats-el"></div>
      </div>
    </div>
  </section>

  <section id="skills">
    <div class="container">
      <h2 class="section-title">Core Competencies</h2>
      <div class="skills-grid" id="skills-grid-el"></div>
    </div>
  </section>

  <section id="experience">
    <div class="container">
      <h2 class="section-title">Professional Experience</h2>
      <div class="timeline" id="timeline-el"></div>
    </div>
  </section>

  <section id="projects">
    <div class="container">
      <h2 class="section-title">Key Initiatives</h2>
      <div class="projects-grid" id="managed-projects-el"></div>
    </div>
  </section>

  <section id="contact">
    <div class="container">
      <h2 class="contact-title" id="contact-title-el">Ready to collaborate?</h2>
      <p class="contact-sub" id="contact-sub-el">Whether you have a project, an opportunity, or just want to say hello — my inbox is always open.</p>
      <div class="contact-links" id="contact-links-el"></div>
    </div>
  </section>

  <footer>
    <p>Sahil Dhiman © 2025 · Executive Portfolio</p>
  </footer>`;

html = html.replace(/<body>[\s\S]*?<script>/, '<body>\n' + newBody + '\n\n<script>');

fs.writeFileSync('theme-executive.html', html);
console.log('Executive Theme updated successfully!');

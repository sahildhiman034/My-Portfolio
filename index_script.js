
// ==================== DATA LAYER ====================
const STORAGE_KEY = "sahilPortfolioData";

const DEFAULT_DATA = {
  hero: {
    firstName: "Sahil",
    lastName: "Dhiman.",
    tagline: "Available for opportunities",
    description: "Junior Project Manager at Toxsl Technologies — leading cross-functional teams across web, mobile & AI-driven products, from J&K's top cab app to a ₹1 Crore AI super-platform.",
    ctaPrimaryText: "View Projects ↗",
    ctaPrimaryLink: "#projects",
    ctaSecondaryText: "Get in Touch",
    ctaSecondaryLink: "#contact",
    navBadge: "@ Toxsl 🟢"
  },
  about: {
    label: "About Me",
    title: "Engineering meets<br>Leadership",
    paragraphs: [
      "I'm a Computer Science Engineer turned Junior Project Manager at Toxsl Technologies — currently overseeing a portfolio of 6+ live products spanning mobility, cloud, F&B delivery, and AI, including ORB, a ₹1 Crore, 22-service AI super-platform under active development.",
      "My career has been built on bridging two worlds: technical understanding and people-first leadership. From three years heading the Student Advisory Council's Cultural Department, to coordinating cross-functional teams across design, dev, QA and clients in fast-paced agency environments.",
      "I believe the best products are built by teams that communicate well — and that's what I show up every day to enable."
    ],
    stats: [
      { number: "6+", label: "Projects Managed" },
      { number: "₹1Cr", label: "Flagship Project Value" },
      { number: "20K+", label: "Users on Live App" },
      { number: "22", label: "Services in ORB Platform" }
    ]
  },
  skills: [
    { icon: "🗂️", name: "Project Coordination" },
    { icon: "👥", name: "Team Leadership" },
    { icon: "📊", name: "Strategic Planning" },
    { icon: "🧠", name: "Problem Solving" },
    { icon: "⚡", name: "Decision Making" },
    { icon: "🐍", name: "Python" },
    { icon: "🤖", name: "Generative AI" },
    { icon: "🔄", name: "SDLC" },
    { icon: "🧪", name: "Software Testing" },
    { icon: "🌐", name: "HTML / CSS / JS" },
    { icon: "👁️", name: "OpenCV" },
    { icon: "🧬", name: "TensorFlow" }
  ],
  experience: [
    {
      role: "Junior Project Manager",
      period: "2025 – Present 🟢",
      company: "Toxsl Technologies",
      location: "Mohali, Punjab",
      points: [
        "Currently managing end-to-end delivery of 6+ live and in-development products across mobility, cloud storage, F&B delivery, and AI domains.",
        "Leading the development of ORB — a ₹1 Crore, AI-powered super-platform integrating 22 services, with voice command automation and intelligent workflow management.",
        "Coordinating cross-functional teams (design, development, QA, and client stakeholders) to ensure milestones are met on time and within scope.",
        "Managing client relationships, sprint planning, risk mitigation, and stakeholder reporting across multiple simultaneous projects.",
        "Driving Agile/SDLC best practices across the team to maintain product quality and delivery efficiency."
      ],
      isCurrent: true,
      highlightColor: "#38e2d4"
    },
    {
      role: "Project Coordinator Intern",
      period: "Apr 2025 – Oct 2025",
      company: "Code Brew Labs",
      location: "Mohali, Punjab",
      points: [
        "Led planning, execution, and monitoring of multiple projects ensuring timely delivery and adherence to objectives.",
        "Coordinated cross-functional teams across development, design, QA, and client stakeholders for seamless workflow.",
        "Prepared detailed project documentation, status reports, and presentations to keep all stakeholders aligned.",
        "Supported risk identification and mitigation strategies for smooth project execution and client satisfaction."
      ],
      isCurrent: false,
      highlightColor: "#4f7cff"
    },
    {
      role: "Cultural Head — SAC",
      period: "Jan 2022 – Feb 2025",
      company: "CGC Jhanjeri",
      location: "Mohali, Punjab",
      points: [
        "Led the Cultural Department for 3 years, bridging students and the Department of Student Affairs (DSA).",
        "Planned and executed multiple campus-wide cultural events including Utsav Fest (National Level).",
        "Managed cross-functional teams, delegated responsibilities, and motivated members to achieve organizational goals.",
        "Collaborated with college management to improve student engagement and campus culture."
      ],
      isCurrent: false,
      highlightColor: "#a78bfa"
    },
    {
      role: "Software Testing Intern",
      period: "Dec 2023 – Mar 2024",
      company: "Baoiam Innovation Pvt. Ltd.",
      location: "Noida, Uttar Pradesh",
      points: [
        "Executed comprehensive software testing and analysis to ensure product quality and functionality.",
        "Conducted detailed testing on the EMI BHARO Portal to identify and resolve potential issues.",
        "Visualized and delivered daily test result reports using HTML, JavaScript, and CSS."
      ],
      isCurrent: false,
      highlightColor: "#38e2d4"
    }
  ],
  projects: {
    flagship: {
      title: "ORB — The AI Super-Platform",
      description: "ORB is a one-of-a-kind AI-powered super-platform that unifies 22 different services under a single intelligent interface. Users can manage multiple applications, automate workflows, and interact entirely through voice commands — just speak and it happens. Built to redefine how businesses and individuals interact with their digital ecosystem, ORB integrates AI at its core, making it adaptive, intelligent, and remarkably intuitive. Currently in active development with a full team across design, engineering, and AI.",
      badge1: "🚀 FLAGSHIP PROJECT",
      badge2: "Under Development",
      badge3: "₹1 Crore Project",
      tags: [
        { text: "AI-Powered", color: "green" },
        { text: "Voice Commands", color: "green" },
        { text: "22 Services", color: "blue" },
        { text: "Super-Platform", color: "purple" },
        { text: "₹1 Crore Budget", color: "blue" },
        { text: "In Development", color: "purple" }
      ]
    },
    managed: [
      {
        num: "01",
        title: "ZenCabs — Jammu & Kashmir's Cab App",
        description: "A full-featured ride-hailing application serving Jammu & Kashmir with 20,000+ active users. ZenCabs connects riders with local drivers across the region, offering real-time tracking, booking, and in-app payments — bringing modern mobility to one of India's most scenic and underserved markets.",
        tags: [
          { text: "Mobile App", color: "blue" },
          { text: "20K+ Users", color: "green" },
          { text: "J&K Region", color: "purple" },
          { text: "Real-time Tracking", color: "blue" }
        ]
      },
      {
        num: "02",
        title: "Cloudoraa — Secure Cloud Storage Platform",
        description: "A cloud storage and data management platform offering two distinct user modes: Individual (personal secure storage for files, documents and media) and Organisation (enterprise-grade team storage with role-based access, collaborative workspaces, and advanced data governance). Cloudoraa focuses on security-first design with encrypted storage and seamless accessibility.",
        tags: [
          { text: "Cloud Platform", color: "blue" },
          { text: "Encrypted Storage", color: "green" },
          { text: "Dual Roles", color: "purple" },
          { text: "SaaS", color: "blue" }
        ]
      },
      {
        num: "03",
        title: "Sweet Mystery — Dubai's Anonymous Cake & Clue Platform",
        description: "A romantic gifting platform based in Dubai where users can send a cake along with a mystery clue to someone they admire — completely anonymously. The recipient scans a QR code on the cake box to unlock the clue and try to figure out who sent it. After 24 hours, a private 15-minute chat is scheduled at 9 PM between sender and recipient. Names and identities remain anonymous unless the sender chooses to reveal themselves — love, mystery, and cake in one delightful experience.",
        tags: [
          { text: "Dubai", color: "blue" },
          { text: "QR Code", color: "green" },
          { text: "Anonymous Chat", color: "purple" },
          { text: "Food Delivery", color: "blue" },
          { text: "Social", color: "blue" }
        ]
      },
      {
        num: "04",
        title: "Free D — Dubai Grocery & Food Delivery",
        description: "A comprehensive on-demand delivery application based in Dubai, offering both grocery delivery and food delivery from local restaurants and stores. Free D provides Dubai residents with a fast, reliable, and wide-ranging marketplace — combining everyday essentials and restaurant meals into a single seamless platform.",
        tags: [
          { text: "Dubai", color: "blue" },
          { text: "Grocery Delivery", color: "green" },
          { text: "Food Delivery", color: "purple" },
          { text: "Mobile App", color: "blue" }
        ]
      },
      {
        num: "05",
        title: "Raasa Kart — India's Street Food Tech Company",
        description: "A groundbreaking food-tech platform that does for street food what OYO did for unorganised hotels — bringing branding, hygiene standards, FSSAI licensing, and digital visibility to thousands of street food vendors across India. Raasa Kart featured on Shark Tank India Season 2, where it received funding from Anupam Mittal (Founder, People Group). The platform onboards vendors to Zomato & Swiggy, provides branded karts, chef training, and grocery supply chains — empowering women entrepreneurs and low-income vendors with digital presence.",
        tags: [
          { text: "FoodTech", color: "blue" },
          { text: "Shark Tank India S2", color: "green" },
          { text: "Street Food", color: "purple" },
          { text: "Zomato / Swiggy", color: "blue" },
          { text: "25K+ Orders", color: "blue" }
        ]
      }
    ],
    personal: [
      {
        num: "P1",
        title: "Signify — Speak With Your Hands",
        description: "A web application empowering the speech-impaired by converting sign language gestures into spoken words in real time — using Python, TensorFlow, and OpenCV. Started at Electrothon 6.0 (NIT Hamirpur) and fully completed thereafter, promoting inclusivity in personal, educational, and professional settings.",
        tags: [
          { text: "Python", color: "blue" },
          { text: "TensorFlow", color: "green" },
          { text: "OpenCV", color: "green" },
          { text: "Hackathon", color: "purple" },
          { text: "AI/ML", color: "blue" }
        ]
      },
      {
        num: "P2",
        title: "Price Protector — The Farmer's Friend",
        description: "An ML-powered platform predicting future crop prices using historical data and seasonal trends, helping Indian farmers decide the best time and place to sell. Features OpenCV-based crop quality assessment for fair and transparent pricing.",
        tags: [
          { text: "Machine Learning", color: "blue" },
          { text: "OpenCV", color: "green" },
          { text: "AgriTech", color: "purple" },
          { text: "Python", color: "blue" }
        ]
      }
    ]
  },
  achievements: [
    { icon: "🏆", title: "Electrothon 6.0 — National Level Hackathon, NIT Hamirpur", subtitle: "Participated and received official certification at one of India's premier technical hackathons." },
    { icon: "🎭", title: "Cultural Head — Student Advisory Council (3 Years)", subtitle: "Led the cultural wing of SAC for three consecutive years, managing large-scale campus events." },
    { icon: "🎓", title: "Class Representative — All 8 Semesters", subtitle: "Elected class representative consistently across the entire B.Tech program." },
    { icon: "💡", title: "IIC Member — Institution Innovation Council", subtitle: "Active contributor to innovation-driven initiatives under India's IIC framework." },
    { icon: "🎪", title: "Event Head — Utsav Fest (National Level)", subtitle: "Headed event operations for Utsav, a national-level college festival with multi-institution participation." },
    { icon: "🤝", title: "Key Member — Department of Student Affairs (DSA)", subtitle: "Played a core advisory role in shaping student experience and campus policy." }
  ],
  contact: {
    title: "Ready to collaborate?<br>Let's talk.",
    subtitle: "Whether you have a project, an opportunity, or just want to say hello — my inbox is always open.",
    links: [
      { icon: "📧", text: "sahildhiman034@gmail.com", url: "mailto:sahildhiman034@gmail.com" },
      { icon: "📱", text: "+91 83529 29751", url: "tel:+918352929751" },
      { icon: "🔗", text: "LinkedIn", url: "https://shorturl.at/m7ed6" },
      { icon: "💻", text: "GitHub", url: "https://t.ly/ldoHV" }
    ]
  },
  footer: {
    text: "Designed & built with ♥ · Sahil Dhiman © 2025 · Kangra, Himachal Pradesh"
  },
  theme: {
    logo: "SD.",
    orbitText: "SD",
    accent: "#4f7cff",
    accent2: "#a78bfa",
    accent3: "#38e2d4"
  }
};

function getData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch(e) { console.error("Error reading portfolio data:", e); }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function esc(str) {
  if (!str) return '';
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function getTagClass(color) {
  if (color === 'green') return 'tag green';
  if (color === 'purple') return 'tag purple';
  return 'tag';
}

// ==================== RENDER ====================
function renderPortfolio() {
  const data = getData();

  // Apply theme colors
  const t = data.theme;
  if (t) {
    if (t.accent) document.documentElement.style.setProperty('--accent', t.accent);
    if (t.accent2) document.documentElement.style.setProperty('--accent2', t.accent2);
    if (t.accent3) document.documentElement.style.setProperty('--accent3', t.accent3);
  }

  // Nav
  document.getElementById('nav-logo').textContent = (t && t.logo) || 'SD.';
  document.getElementById('nav-badge').textContent = data.hero.navBadge || '';

  // Hero
  document.getElementById('hero-firstName-el').textContent = data.hero.firstName || '';
  document.getElementById('hero-lastName-el').textContent = data.hero.lastName || '';
  document.getElementById('hero-tagline-el').textContent = data.hero.tagline || '';
  document.getElementById('hero-desc-el').textContent = data.hero.description || '';
  const cta1 = document.getElementById('hero-cta1');
  cta1.textContent = data.hero.ctaPrimaryText || '';
  cta1.href = data.hero.ctaPrimaryLink || '#';
  const cta2 = document.getElementById('hero-cta2');
  cta2.textContent = data.hero.ctaSecondaryText || '';
  cta2.href = data.hero.ctaSecondaryLink || '#';
  document.getElementById('orbit-center-el').textContent = (t && t.orbitText) || 'SD';

  // About
  document.getElementById('about-label-el').textContent = data.about.label || '';
  document.getElementById('about-title-el').innerHTML = data.about.title || '';
  const aboutTextEl = document.getElementById('about-text-el');
  aboutTextEl.innerHTML = data.about.paragraphs.map(p => `<p>${esc(p)}</p>`).join('');

  const aboutStatsEl = document.getElementById('about-stats-el');
  aboutStatsEl.innerHTML = data.about.stats.map(s => `
    <div class="stat-card">
      <div class="stat-number">${esc(s.number)}</div>
      <div class="stat-label">${esc(s.label)}</div>
    </div>
  `).join('');

  // Skills
  const skillsGrid = document.getElementById('skills-grid-el');
  skillsGrid.innerHTML = data.skills.map(s => `
    <div class="skill-chip reveal">
      <span class="skill-icon">${s.icon}</span>${esc(s.name)}
    </div>
  `).join('');

  // Experience
  const timelineEl = document.getElementById('timeline-el');
  timelineEl.innerHTML = data.experience.map(exp => {
    const isC = exp.isCurrent;
    const hc = exp.highlightColor || 'var(--accent)';
    const dotStyle = isC
      ? `background:${hc};box-shadow:0 0 16px ${hc};width:18px;height:18px;left:-2.4rem;`
      : `background:${hc};box-shadow:0 0 12px ${hc}`;
    const cardBorder = isC ? `border-color:${hc}40;` : '';
    const periodStyle = isC
      ? `background:${hc}1f;color:${hc};`
      : '';
    const companyColor = isC ? hc : 'var(--accent2)';

    return `
    <div class="timeline-item">
      <div class="timeline-dot" style="${dotStyle}"></div>
      <div class="exp-card" style="${cardBorder}">
        <div class="exp-header">
          <div class="exp-role">${esc(exp.role)}</div>
          <div class="exp-period" ${periodStyle ? `style="${periodStyle}"` : ''}>${esc(exp.period)}</div>
        </div>
        <div class="exp-company" style="color:${companyColor}">${esc(exp.company)} · ${esc(exp.location)}</div>
        <ul class="exp-points">
          ${exp.points.map(p => `<li>${esc(p)}</li>`).join('')}
        </ul>
      </div>
    </div>`;
  }).join('');

  // Flagship Project
  const f = data.projects.flagship;
  const flagshipEl = document.getElementById('flagship-card-el');
  flagshipEl.innerHTML = `
    <div style="position:absolute;top:0;right:0;width:300px;height:300px;background:radial-gradient(circle,rgba(56,226,212,0.08) 0%,transparent 70%);pointer-events:none;"></div>
    <div style="display:flex;align-items:center;gap:1rem;margin-bottom:1rem;flex-wrap:wrap;">
      <div style="background:linear-gradient(135deg,#38e2d4,#4f7cff);padding:0.4rem 1rem;border-radius:100px;font-size:0.75rem;font-weight:700;color:#fff;letter-spacing:0.1em;">${esc(f.badge1)}</div>
      <div style="background:rgba(56,226,212,0.1);border:1px solid rgba(56,226,212,0.3);padding:0.4rem 1rem;border-radius:100px;font-size:0.75rem;color:#38e2d4;font-weight:600;">${esc(f.badge2)}</div>
      <div style="background:rgba(255,200,0,0.1);border:1px solid rgba(255,200,0,0.3);padding:0.4rem 1rem;border-radius:100px;font-size:0.75rem;color:#ffc800;font-weight:600;">${esc(f.badge3)}</div>
    </div>
    <div style="font-family:'Syne',sans-serif;font-size:2rem;font-weight:800;margin-bottom:0.5rem;background:linear-gradient(135deg,#38e2d4,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">${esc(f.title)}</div>
    <p style="color:var(--text-dim);line-height:1.8;margin-bottom:1.5rem;max-width:700px;">${esc(f.description)}</p>
    <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
      ${f.tags.map(tag => `<span class="${getTagClass(tag.color)}">${esc(tag.text)}</span>`).join('')}
    </div>
  `;

  // Managed Projects
  const managedEl = document.getElementById('managed-projects-el');
  managedEl.innerHTML = data.projects.managed.map((p, i) => `
    <div class="project-card" style="transition-delay:${i * 0.08}s">
      <div class="project-num">${esc(p.num)}</div>
      <div class="project-title">${esc(p.title)}</div>
      <p class="project-desc">${esc(p.description)}</p>
      <div class="project-tags">
        ${p.tags.map(tag => `<span class="${getTagClass(tag.color)}">${esc(tag.text)}</span>`).join('')}
      </div>
    </div>
  `).join('');

  // Personal Projects
  const personalEl = document.getElementById('personal-projects-el');
  personalEl.innerHTML = data.projects.personal.map((p, i) => `
    <div class="project-card" style="transition-delay:${i * 0.1}s">
      <div class="project-num">${esc(p.num)}</div>
      <div class="project-title">${esc(p.title)}</div>
      <p class="project-desc">${esc(p.description)}</p>
      <div class="project-tags">
        ${p.tags.map(tag => `<span class="${getTagClass(tag.color)}">${esc(tag.text)}</span>`).join('')}
      </div>
    </div>
  `).join('');

  // Achievements
  const achievementsEl = document.getElementById('achievements-list-el');
  achievementsEl.innerHTML = data.achievements.map(a => `
    <div class="achievement-item">
      <div class="achievement-icon">${a.icon}</div>
      <div>
        <div class="achievement-text">${esc(a.title)}</div>
        <div class="achievement-sub">${esc(a.subtitle)}</div>
      </div>
    </div>
  `).join('');

  // Contact
  document.getElementById('contact-title-el').innerHTML = data.contact.title || '';
  document.getElementById('contact-sub-el').textContent = data.contact.subtitle || '';
  const contactLinksEl = document.getElementById('contact-links-el');
  contactLinksEl.innerHTML = data.contact.links.map(l => `
    <a href="${esc(l.url)}" ${l.url.startsWith('mailto:') || l.url.startsWith('tel:') ? '' : 'target="_blank"'} class="contact-link">${l.icon} ${esc(l.text)}</a>
  `).join('');

  // Footer
  const footerParts = (data.footer.text || '').split('♥');
  if (footerParts.length === 2) {
    document.getElementById('footer-text-el').innerHTML =
      `${esc(footerParts[0])}<a href="admin.html" class="admin-link" title="Admin Panel">♥</a>${esc(footerParts[1])}`;
  } else {
    document.getElementById('footer-text-el').innerHTML =
      `<a href="admin.html" class="admin-link" title="Admin Panel">${esc(data.footer.text)}</a>`;
  }

  // Re-observe all dynamic elements for scroll reveal
  setupObserver();
}

// ==================== SCROLL REVEAL ====================
function setupObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .timeline-item, .project-card, .achievement-item').forEach(el => observer.observe(el));

  // Staggered skill reveals
  document.querySelectorAll('.skill-chip.reveal').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.06) + 's';
  });
  document.querySelectorAll('.achievement-item').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.1) + 's';
  });
  document.querySelectorAll('.project-card').forEach((el, i) => {
    el.style.transitionDelay = (i * 0.15) + 's';
  });
}

// ==================== INIT ====================
renderPortfolio();

// ==================== CUSTOM CURSOR ====================
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animRing() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

// Event delegation for cursor hover animations
document.addEventListener('mouseover', e => {
  const target = e.target.closest('a, button, .skill-chip, .stat-card, .project-card, .achievement-item');
  if (target) {
    cursor.classList.add('hovered');
    ring.classList.add('hovered');
  }
});

document.addEventListener('mouseout', e => {
  const target = e.target.closest('a, button, .skill-chip, .stat-card, .project-card, .achievement-item');
  if (target) {
    cursor.classList.remove('hovered');
    ring.classList.remove('hovered');
  }
});

// Cursor click ripple effect
document.addEventListener('mousedown', () => {
  cursor.classList.add('active');
  ring.classList.add('active');
});

document.addEventListener('mouseup', () => {
  cursor.classList.remove('active');
  ring.classList.remove('active');
});

// ==================== SCROLL LISTENERS ====================
window.addEventListener('scroll', () => {
  const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  
  // Update scroll progress bar
  const progressEl = document.getElementById('scroll-progress');
  if (progressEl) progressEl.style.width = scrolled + '%';
  
  // Parallax translation for the orbit graphic
  document.documentElement.style.setProperty('--scroll-y', (winScroll * 0.15) + 'px');
});

// ==================== PARTICLE CANVAS ====================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let W, H, particles = [];
function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', resize);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * W; this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.3; this.vy = (Math.random() - 0.5) * 0.3;
    this.r = Math.random() * 1.5 + 0.3;
    this.alpha = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '79,124,255' : (Math.random() > 0.5 ? '167,139,250' : '56,226,212');
  }
  update() {
    // Interactive mouse repulsion/drift
    const dx = this.x - mx;
    const dy = this.y - my;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 180) {
      const force = (180 - dist) / 180;
      this.x += (dx / dist) * force * 0.8;
      this.y += (dy / dist) * force * 0.8;
    }
    
    this.x += this.vx; this.y += this.vy;
    if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
    ctx.fill();
  }
}

for (let i = 0; i < 120; i++) particles.push(new Particle());

function drawConnections() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 100) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(79,124,255,${0.06 * (1 - dist/100)})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, W, H);
  particles.forEach(p => { p.update(); p.draw(); });
  drawConnections();
  requestAnimationFrame(animate);
}
animate();

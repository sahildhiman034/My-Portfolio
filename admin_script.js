
// ==================== DEFAULT DATA ====================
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

const ADMIN_PASSWORD = "sahil2025";
const STORAGE_KEY = "sahilPortfolioData";

// ==================== DATA MANAGEMENT ====================
function getData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch(e) { console.error("Error reading data:", e); }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let currentData = getData();

// ==================== AUTH ====================
function attemptLogin() {
  const pwd = document.getElementById('login-password').value;
  if (pwd === ADMIN_PASSWORD) {
    sessionStorage.setItem('adminAuth', 'true');
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('admin-app').classList.add('active');
    loadAllSections();
  } else {
    document.getElementById('login-error').style.display = 'block';
    document.getElementById('login-password').value = '';
    document.getElementById('login-password').focus();
  }
}

document.getElementById('login-password').addEventListener('keydown', e => {
  if (e.key === 'Enter') attemptLogin();
});

function logout() {
  sessionStorage.removeItem('adminAuth');
  location.reload();
}

// Check session on load
if (sessionStorage.getItem('adminAuth') === 'true') {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('admin-app').classList.add('active');
  setTimeout(() => loadAllSections(), 50);
}

// ==================== TOAST ====================
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  const icons = { success: '✓', error: '✕', info: 'ℹ' };
  toast.innerHTML = `<span>${icons[type] || '✓'}</span> ${message}`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}

// ==================== NAVIGATION ====================
function showSection(name) {
  document.querySelectorAll('.section-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(`panel-${name}`).classList.add('active');
  document.querySelector(`.nav-item[data-section="${name}"]`).classList.add('active');
  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// ==================== LOAD ALL SECTIONS ====================
function loadAllSections() {
  currentData = getData();
  loadHero();
  loadAbout();
  loadSkills();
  loadExperience();
  loadProjects();
  loadAchievements();
  loadContact();
  loadFooter();
  loadTheme();
}

// ==================== HERO ====================
function loadHero() {
  const d = currentData.hero;
  document.getElementById('hero-firstName').value = d.firstName || '';
  document.getElementById('hero-lastName').value = d.lastName || '';
  document.getElementById('hero-tagline').value = d.tagline || '';
  document.getElementById('hero-description').value = d.description || '';
  document.getElementById('hero-ctaPrimaryText').value = d.ctaPrimaryText || '';
  document.getElementById('hero-ctaPrimaryLink').value = d.ctaPrimaryLink || '';
  document.getElementById('hero-ctaSecondaryText').value = d.ctaSecondaryText || '';
  document.getElementById('hero-ctaSecondaryLink').value = d.ctaSecondaryLink || '';
  document.getElementById('hero-navBadge').value = d.navBadge || '';
}

function saveHero() {
  currentData.hero = {
    firstName: document.getElementById('hero-firstName').value,
    lastName: document.getElementById('hero-lastName').value,
    tagline: document.getElementById('hero-tagline').value,
    description: document.getElementById('hero-description').value,
    ctaPrimaryText: document.getElementById('hero-ctaPrimaryText').value,
    ctaPrimaryLink: document.getElementById('hero-ctaPrimaryLink').value,
    ctaSecondaryText: document.getElementById('hero-ctaSecondaryText').value,
    ctaSecondaryLink: document.getElementById('hero-ctaSecondaryLink').value,
    navBadge: document.getElementById('hero-navBadge').value
  };
}

// ==================== ABOUT ====================
function loadAbout() {
  const d = currentData.about;
  document.getElementById('about-label').value = d.label || '';
  document.getElementById('about-title').value = d.title || '';
  document.getElementById('about-p1').value = d.paragraphs[0] || '';
  document.getElementById('about-p2').value = d.paragraphs[1] || '';
  document.getElementById('about-p3').value = d.paragraphs[2] || '';
  renderAboutStats();
}

function renderAboutStats() {
  const container = document.getElementById('about-stats-grid');
  container.innerHTML = '';
  currentData.about.stats.forEach((s, i) => {
    container.innerHTML += `
      <div class="editor-card" style="margin-bottom:0;">
        <div class="form-group" style="margin-bottom:0.8rem;">
          <label class="form-label">Number</label>
          <input type="text" class="form-input" id="stat-num-${i}" value="${escHtml(s.number)}">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Label</label>
          <input type="text" class="form-input" id="stat-label-${i}" value="${escHtml(s.label)}">
        </div>
      </div>
    `;
  });
}

function saveAbout() {
  currentData.about.label = document.getElementById('about-label').value;
  currentData.about.title = document.getElementById('about-title').value;
  currentData.about.paragraphs = [
    document.getElementById('about-p1').value,
    document.getElementById('about-p2').value,
    document.getElementById('about-p3').value
  ];
  currentData.about.stats = currentData.about.stats.map((s, i) => ({
    number: document.getElementById(`stat-num-${i}`).value,
    label: document.getElementById(`stat-label-${i}`).value
  }));
}

// ==================== SKILLS ====================
function loadSkills() {
  renderSkills();
}

function renderSkills() {
  const container = document.getElementById('skills-list');
  container.innerHTML = '';
  currentData.skills.forEach((s, i) => {
    const card = document.createElement('div');
    card.className = 'editor-card';
    card.draggable = true;
    card.dataset.index = i;
    card.dataset.type = 'skills';
    card.innerHTML = `
      <div class="card-header">
        <div class="card-title">
          <span class="drag-handle" title="Drag to reorder">⠿</span>
          <span>${s.icon} ${escHtml(s.name)}</span>
        </div>
        <div class="card-actions">
          <button class="btn-icon danger" title="Delete" onclick="removeSkill(${i})">✕</button>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Icon (emoji)</label>
          <input type="text" class="form-input" id="skill-icon-${i}" value="${s.icon}">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Name</label>
          <input type="text" class="form-input" id="skill-name-${i}" value="${escHtml(s.name)}">
        </div>
      </div>
    `;
    setupDrag(card, 'skills');
    container.appendChild(card);
  });
}

function addSkill() {
  currentData.skills.push({ icon: "⭐", name: "New Skill" });
  renderSkills();
  showToast("Skill added", "info");
}

function removeSkill(i) {
  currentData.skills.splice(i, 1);
  renderSkills();
  showToast("Skill removed", "info");
}

function saveSkills() {
  currentData.skills = currentData.skills.map((s, i) => ({
    icon: document.getElementById(`skill-icon-${i}`).value,
    name: document.getElementById(`skill-name-${i}`).value
  }));
}

// ==================== EXPERIENCE ====================
function loadExperience() {
  renderExperience();
}

function renderExperience() {
  const container = document.getElementById('experience-list');
  container.innerHTML = '';
  currentData.experience.forEach((exp, i) => {
    const card = document.createElement('div');
    card.className = 'editor-card';
    card.draggable = true;
    card.dataset.index = i;
    card.dataset.type = 'experience';
    card.innerHTML = `
      <div class="card-header">
        <div class="card-title">
          <span class="drag-handle" title="Drag to reorder">⠿</span>
          <span style="color:${exp.highlightColor}">${escHtml(exp.role)}</span>
        </div>
        <div class="card-actions">
          <button class="btn-icon danger" title="Delete" onclick="removeExperience(${i})">✕</button>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Role / Title</label>
          <input type="text" class="form-input" id="exp-role-${i}" value="${escHtml(exp.role)}">
        </div>
        <div class="form-group">
          <label class="form-label">Period</label>
          <input type="text" class="form-input" id="exp-period-${i}" value="${escHtml(exp.period)}">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Company</label>
          <input type="text" class="form-input" id="exp-company-${i}" value="${escHtml(exp.company)}">
        </div>
        <div class="form-group">
          <label class="form-label">Location</label>
          <input type="text" class="form-input" id="exp-location-${i}" value="${escHtml(exp.location)}">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Highlight Color</label>
          <div class="color-group">
            <input type="color" class="color-input" id="exp-color-${i}" value="${exp.highlightColor}">
            <input type="text" class="form-input" id="exp-color-hex-${i}" value="${exp.highlightColor}" style="width:120px;">
          </div>
        </div>
        <div class="form-group" style="display:flex;align-items:flex-end;gap:0.5rem;">
          <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;font-size:0.85rem;color:var(--text-dim);">
            <input type="checkbox" id="exp-current-${i}" ${exp.isCurrent ? 'checked' : ''} style="width:16px;height:16px;">
            Current Position
          </label>
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Bullet Points</label>
        <div class="bullets-editor" id="exp-bullets-${i}">
          ${exp.points.map((p, j) => `
            <div class="bullet-row">
              <input type="text" class="form-input" value="${escHtml(p)}" data-exp="${i}" data-bullet="${j}">
              <button class="btn-icon danger" title="Remove" onclick="removeExpBullet(${i}, ${j})">✕</button>
            </div>
          `).join('')}
        </div>
        <button class="add-bullet-btn" onclick="addExpBullet(${i})">+ Add bullet point</button>
      </div>
    `;
    // Sync color picker
    setTimeout(() => {
      const picker = document.getElementById(`exp-color-${i}`);
      const hex = document.getElementById(`exp-color-hex-${i}`);
      if (picker && hex) {
        picker.addEventListener('input', () => { hex.value = picker.value; });
        hex.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(hex.value)) picker.value = hex.value; });
      }
    }, 0);
    setupDrag(card, 'experience');
    container.appendChild(card);
  });
}

function addExperience() {
  currentData.experience.push({
    role: "New Role", period: "2025", company: "Company", location: "Location",
    points: ["Describe your responsibilities..."],
    isCurrent: false, highlightColor: "#4f7cff"
  });
  renderExperience();
  showToast("Experience added", "info");
}

function removeExperience(i) {
  currentData.experience.splice(i, 1);
  renderExperience();
  showToast("Experience removed", "info");
}

function addExpBullet(expIdx) {
  currentData.experience[expIdx].points.push("");
  renderExperience();
}

function removeExpBullet(expIdx, bulletIdx) {
  currentData.experience[expIdx].points.splice(bulletIdx, 1);
  renderExperience();
}

function saveExperience() {
  currentData.experience = currentData.experience.map((exp, i) => ({
    role: document.getElementById(`exp-role-${i}`).value,
    period: document.getElementById(`exp-period-${i}`).value,
    company: document.getElementById(`exp-company-${i}`).value,
    location: document.getElementById(`exp-location-${i}`).value,
    highlightColor: document.getElementById(`exp-color-hex-${i}`).value || document.getElementById(`exp-color-${i}`).value,
    isCurrent: document.getElementById(`exp-current-${i}`).checked,
    points: Array.from(document.querySelectorAll(`[data-exp="${i}"][data-bullet]`)).map(el => el.value)
  }));
}

// ==================== PROJECTS ====================
function loadProjects() {
  renderFlagship();
  renderProjectList('managed');
  renderProjectList('personal');
}

function renderFlagship() {
  const f = currentData.projects.flagship;
  document.getElementById('flagship-title').value = f.title || '';
  document.getElementById('flagship-desc').value = f.description || '';
  document.getElementById('flagship-badge1').value = f.badge1 || '';
  document.getElementById('flagship-badge2').value = f.badge2 || '';
  document.getElementById('flagship-badge3').value = f.badge3 || '';
  renderFlagshipTags();
}

function renderFlagshipTags() {
  const container = document.getElementById('flagship-tags');
  const tags = currentData.projects.flagship.tags || [];
  container.innerHTML = tags.map((t, i) => `
    <span class="tag-item" style="${getTagStyle(t.color)}">
      ${escHtml(t.text)}
      <span class="tag-remove" onclick="removeFlagshipTag(${i})">✕</span>
    </span>
  `).join('');
  container.innerHTML += `<input type="text" class="tag-add-input" placeholder="+ Add tag (Enter)" onkeydown="addFlagshipTag(event)">`;
}

function addFlagshipTag(e) {
  if (e.key !== 'Enter' || !e.target.value.trim()) return;
  currentData.projects.flagship.tags.push({ text: e.target.value.trim(), color: "blue" });
  renderFlagshipTags();
}

function removeFlagshipTag(i) {
  currentData.projects.flagship.tags.splice(i, 1);
  renderFlagshipTags();
}

function renderProjectList(type) {
  const container = document.getElementById(`${type}-projects-list`);
  const list = currentData.projects[type];
  container.innerHTML = '';
  list.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'editor-card';
    card.draggable = true;
    card.dataset.index = i;
    card.dataset.type = `project-${type}`;
    card.innerHTML = `
      <div class="card-header">
        <div class="card-title">
          <span class="drag-handle" title="Drag to reorder">⠿</span>
          <span>${escHtml(p.num)} — ${escHtml(p.title)}</span>
        </div>
        <div class="card-actions">
          <button class="btn-icon danger" title="Delete" onclick="removeProject('${type}', ${i})">✕</button>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Number</label>
          <input type="text" class="form-input" id="proj-${type}-num-${i}" value="${escHtml(p.num)}">
        </div>
        <div class="form-group">
          <label class="form-label">Title</label>
          <input type="text" class="form-input" id="proj-${type}-title-${i}" value="${escHtml(p.title)}">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Description</label>
        <textarea class="form-textarea" id="proj-${type}-desc-${i}" rows="4">${escHtml(p.description)}</textarea>
      </div>
      <div class="form-group">
        <label class="form-label">Tags (press Enter to add)</label>
        <div class="tags-editor" id="proj-${type}-tags-${i}"></div>
      </div>
    `;
    setupDrag(card, `project-${type}`);
    container.appendChild(card);
    // Render tags
    renderProjectTags(type, i);
  });
}

function renderProjectTags(type, idx) {
  const container = document.getElementById(`proj-${type}-tags-${idx}`);
  const tags = currentData.projects[type][idx].tags || [];
  container.innerHTML = tags.map((t, j) => `
    <span class="tag-item" style="${getTagStyle(t.color)}">
      ${escHtml(t.text)}
      <span class="tag-remove" onclick="removeProjectTag('${type}', ${idx}, ${j})">✕</span>
    </span>
  `).join('');
  container.innerHTML += `<input type="text" class="tag-add-input" placeholder="+ Add tag (Enter)" onkeydown="addProjectTag(event, '${type}', ${idx})">`;
}

function addProjectTag(e, type, idx) {
  if (e.key !== 'Enter' || !e.target.value.trim()) return;
  currentData.projects[type][idx].tags.push({ text: e.target.value.trim(), color: "blue" });
  renderProjectTags(type, idx);
}

function removeProjectTag(type, idx, tagIdx) {
  currentData.projects[type][idx].tags.splice(tagIdx, 1);
  renderProjectTags(type, idx);
}

function addProject(type) {
  const num = type === 'personal' ? `P${currentData.projects[type].length + 1}` : `0${currentData.projects[type].length + 1}`;
  currentData.projects[type].push({
    num, title: "New Project", description: "Project description...", tags: []
  });
  renderProjectList(type);
  showToast("Project added", "info");
}

function removeProject(type, i) {
  currentData.projects[type].splice(i, 1);
  renderProjectList(type);
  showToast("Project removed", "info");
}

function saveProjects() {
  // Save flagship
  currentData.projects.flagship.title = document.getElementById('flagship-title').value;
  currentData.projects.flagship.description = document.getElementById('flagship-desc').value;
  currentData.projects.flagship.badge1 = document.getElementById('flagship-badge1').value;
  currentData.projects.flagship.badge2 = document.getElementById('flagship-badge2').value;
  currentData.projects.flagship.badge3 = document.getElementById('flagship-badge3').value;
  // tags are already saved in-place

  // Save managed & personal
  ['managed', 'personal'].forEach(type => {
    currentData.projects[type] = currentData.projects[type].map((p, i) => ({
      ...p,
      num: document.getElementById(`proj-${type}-num-${i}`).value,
      title: document.getElementById(`proj-${type}-title-${i}`).value,
      description: document.getElementById(`proj-${type}-desc-${i}`).value
      // tags are saved in-place
    }));
  });
}

// ==================== ACHIEVEMENTS ====================
function loadAchievements() {
  renderAchievements();
}

function renderAchievements() {
  const container = document.getElementById('achievements-list');
  container.innerHTML = '';
  currentData.achievements.forEach((a, i) => {
    const card = document.createElement('div');
    card.className = 'editor-card';
    card.draggable = true;
    card.dataset.index = i;
    card.dataset.type = 'achievements';
    card.innerHTML = `
      <div class="card-header">
        <div class="card-title">
          <span class="drag-handle" title="Drag to reorder">⠿</span>
          <span>${a.icon} ${escHtml(a.title)}</span>
        </div>
        <div class="card-actions">
          <button class="btn-icon danger" title="Delete" onclick="removeAchievement(${i})">✕</button>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Icon (emoji)</label>
          <input type="text" class="form-input" id="ach-icon-${i}" value="${a.icon}" style="width:80px;">
        </div>
        <div class="form-group" style="flex:2;">
          <label class="form-label">Title</label>
          <input type="text" class="form-input" id="ach-title-${i}" value="${escHtml(a.title)}">
        </div>
      </div>
      <div class="form-group" style="margin-bottom:0;">
        <label class="form-label">Subtitle</label>
        <input type="text" class="form-input" id="ach-subtitle-${i}" value="${escHtml(a.subtitle)}">
      </div>
    `;
    setupDrag(card, 'achievements');
    container.appendChild(card);
  });
}

function addAchievement() {
  currentData.achievements.push({ icon: "⭐", title: "New Achievement", subtitle: "Description..." });
  renderAchievements();
  showToast("Achievement added", "info");
}

function removeAchievement(i) {
  currentData.achievements.splice(i, 1);
  renderAchievements();
  showToast("Achievement removed", "info");
}

function saveAchievements() {
  currentData.achievements = currentData.achievements.map((a, i) => ({
    icon: document.getElementById(`ach-icon-${i}`).value,
    title: document.getElementById(`ach-title-${i}`).value,
    subtitle: document.getElementById(`ach-subtitle-${i}`).value
  }));
}

// ==================== CONTACT ====================
function loadContact() {
  const d = currentData.contact;
  document.getElementById('contact-title').value = d.title || '';
  document.getElementById('contact-subtitle').value = d.subtitle || '';
  renderContactLinks();
}

function renderContactLinks() {
  const container = document.getElementById('contact-links-list');
  container.innerHTML = '';
  currentData.contact.links.forEach((l, i) => {
    const card = document.createElement('div');
    card.className = 'editor-card';
    card.innerHTML = `
      <div class="card-header">
        <div class="card-title"><span>${l.icon} ${escHtml(l.text)}</span></div>
        <div class="card-actions">
          <button class="btn-icon danger" title="Delete" onclick="removeContactLink(${i})">✕</button>
        </div>
      </div>
      <div class="form-row" style="grid-template-columns:80px 1fr 1fr;">
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Icon</label>
          <input type="text" class="form-input" id="cl-icon-${i}" value="${l.icon}">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">Text</label>
          <input type="text" class="form-input" id="cl-text-${i}" value="${escHtml(l.text)}">
        </div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label">URL</label>
          <input type="text" class="form-input" id="cl-url-${i}" value="${escHtml(l.url)}">
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function addContactLink() {
  currentData.contact.links.push({ icon: "🔗", text: "New Link", url: "https://" });
  renderContactLinks();
  showToast("Contact link added", "info");
}

function removeContactLink(i) {
  currentData.contact.links.splice(i, 1);
  renderContactLinks();
  showToast("Contact link removed", "info");
}

function saveContact() {
  currentData.contact.title = document.getElementById('contact-title').value;
  currentData.contact.subtitle = document.getElementById('contact-subtitle').value;
  currentData.contact.links = currentData.contact.links.map((l, i) => ({
    icon: document.getElementById(`cl-icon-${i}`).value,
    text: document.getElementById(`cl-text-${i}`).value,
    url: document.getElementById(`cl-url-${i}`).value
  }));
}

// ==================== FOOTER ====================
function loadFooter() {
  document.getElementById('footer-text').value = currentData.footer.text || '';
}

function saveFooterData() {
  currentData.footer.text = document.getElementById('footer-text').value;
}

// ==================== THEME ====================
function loadTheme() {
  const t = currentData.theme;
  document.getElementById('theme-logo').value = t.logo || '';
  document.getElementById('theme-orbitText').value = t.orbitText || '';
  document.getElementById('theme-accent').value = t.accent;
  document.getElementById('theme-accent-hex').value = t.accent;
  document.getElementById('preview-accent').style.background = t.accent;
  document.getElementById('theme-accent2').value = t.accent2;
  document.getElementById('theme-accent2-hex').value = t.accent2;
  document.getElementById('preview-accent2').style.background = t.accent2;
  document.getElementById('theme-accent3').value = t.accent3;
  document.getElementById('theme-accent3-hex').value = t.accent3;
  document.getElementById('preview-accent3').style.background = t.accent3;

  // Sync pickers
  ['accent', 'accent2', 'accent3'].forEach(key => {
    const picker = document.getElementById(`theme-${key}`);
    const hex = document.getElementById(`theme-${key}-hex`);
    const preview = document.getElementById(`preview-${key}`);
    picker.addEventListener('input', () => { hex.value = picker.value; preview.style.background = picker.value; });
    hex.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(hex.value)) { picker.value = hex.value; preview.style.background = hex.value; } });
  });
}

function saveTheme() {
  currentData.theme = {
    logo: document.getElementById('theme-logo').value,
    orbitText: document.getElementById('theme-orbitText').value,
    accent: document.getElementById('theme-accent-hex').value || document.getElementById('theme-accent').value,
    accent2: document.getElementById('theme-accent2-hex').value || document.getElementById('theme-accent2').value,
    accent3: document.getElementById('theme-accent3-hex').value || document.getElementById('theme-accent3').value
  };
}

// ==================== SAVE / RESET ====================
function saveSection(section) {
  switch (section) {
    case 'hero': saveHero(); break;
    case 'about': saveAbout(); break;
    case 'skills': saveSkills(); break;
    case 'experience': saveExperience(); break;
    case 'projects': saveProjects(); break;
    case 'achievements': saveAchievements(); break;
    case 'contact': saveContact(); break;
    case 'footer': saveFooterData(); break;
    case 'theme': saveTheme(); break;
  }
  saveData(currentData);
  showToast(`${section.charAt(0).toUpperCase() + section.slice(1)} section saved!`, 'success');
}

function resetSection(section) {
  if (!confirm(`Reset the ${section} section to defaults? This will discard your changes.`)) return;
  const defaults = JSON.parse(JSON.stringify(DEFAULT_DATA));
  if (section === 'projects') {
    currentData.projects = defaults.projects;
  } else {
    currentData[section] = defaults[section];
  }
  saveData(currentData);
  loadAllSections();
  showToast(`${section.charAt(0).toUpperCase() + section.slice(1)} section reset!`, 'info');
}

// ==================== EXPORT / IMPORT ====================
function exportData() {
  const blob = new Blob([JSON.stringify(currentData, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `portfolio-data-${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showToast("Data exported successfully!", "success");
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const imported = JSON.parse(e.target.result);
      currentData = imported;
      saveData(currentData);
      loadAllSections();
      showToast("Data imported successfully!", "success");
    } catch (err) {
      showToast("Invalid JSON file!", "error");
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

// ==================== DRAG & DROP ====================
let draggedEl = null;
let draggedType = '';

function setupDrag(el, type) {
  el.addEventListener('dragstart', (e) => {
    draggedEl = el;
    draggedType = type;
    el.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });
  el.addEventListener('dragend', () => {
    el.classList.remove('dragging');
    draggedEl = null;
  });
  el.addEventListener('dragover', (e) => {
    e.preventDefault();
    if (!draggedEl || draggedEl === el || el.dataset.type !== draggedType) return;
    const rect = el.getBoundingClientRect();
    const mid = rect.top + rect.height / 2;
    if (e.clientY < mid) {
      el.parentNode.insertBefore(draggedEl, el);
    } else {
      el.parentNode.insertBefore(draggedEl, el.nextSibling);
    }
    // Update data array
    updateOrder(type);
  });
}

function updateOrder(type) {
  let container, dataArr;
  if (type === 'skills') {
    container = document.getElementById('skills-list');
    dataArr = currentData.skills;
  } else if (type === 'experience') {
    container = document.getElementById('experience-list');
    dataArr = currentData.experience;
  } else if (type === 'achievements') {
    container = document.getElementById('achievements-list');
    dataArr = currentData.achievements;
  } else if (type === 'project-managed') {
    container = document.getElementById('managed-projects-list');
    dataArr = currentData.projects.managed;
  } else if (type === 'project-personal') {
    container = document.getElementById('personal-projects-list');
    dataArr = currentData.projects.personal;
  } else return;

  const cards = container.querySelectorAll('.editor-card');
  const newOrder = [];
  cards.forEach(c => {
    const idx = parseInt(c.dataset.index);
    if (!isNaN(idx) && dataArr[idx]) newOrder.push(dataArr[idx]);
  });

  if (type === 'skills') currentData.skills = newOrder;
  else if (type === 'experience') currentData.experience = newOrder;
  else if (type === 'achievements') currentData.achievements = newOrder;
  else if (type === 'project-managed') currentData.projects.managed = newOrder;
  else if (type === 'project-personal') currentData.projects.personal = newOrder;
}

// ==================== UTILS ====================
function escHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getTagStyle(color) {
  if (color === 'green') return 'background:rgba(56,226,212,0.1);color:#38e2d4;border-color:rgba(56,226,212,0.2);';
  if (color === 'purple') return 'background:rgba(167,139,250,0.1);color:#a78bfa;border-color:rgba(167,139,250,0.2);';
  return 'background:rgba(79,124,255,0.1);color:#4f7cff;border-color:rgba(79,124,255,0.2);';
}

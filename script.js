// Dynamic copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// ---------------- Mobile Menu Toggle ----------------
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const menuIcon = document.getElementById('menu-icon');

menuToggle.addEventListener('click', () => {
  const isHidden = mobileMenu.classList.toggle('hidden');
  menuIcon.className = isHidden ? 'fa-solid fa-bars text-lg' : 'fa-solid fa-xmark text-lg';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuIcon.className = 'fa-solid fa-bars text-lg';
  });
});

// ---------------- Sticky Navbar Scroll Effect ----------------
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scroll-progress');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('main section[id]');

window.addEventListener('scroll', () => {
  // Scroll progress bar width
  const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  if (window.scrollY > 40) {
    navbar.classList.add('bg-obsidian/95', 'border-white/10', 'shadow-lg');
    navbar.classList.remove('bg-obsidian/70', 'border-transparent');
  } else {
    navbar.classList.remove('bg-obsidian/95', 'border-white/10', 'shadow-lg');
    navbar.classList.add('bg-obsidian/70', 'border-transparent');
  }

  // Active navbar link highlighting
  let currentSection = '';
  sections.forEach(sec => {
    const secTop = sec.offsetTop - 140;
    if (window.scrollY >= secTop) {
      currentSection = sec.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === `#${currentSection}`);
  });
});

// ---------------- Printable Resume Trigger ----------------
document.getElementById('print-resume-btn').addEventListener('click', () => {
  window.print();
});

// ---------------- Interactive Mini-Terminal ----------------
const terminalForm = document.getElementById('terminal-form');
const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const terminalCommands = {
  help: 'Available commands: <span class="text-white font-bold">skills</span>, <span class="text-white font-bold">projects</span>, <span class="text-white font-bold">education</span>, <span class="text-white font-bold">certifications</span>, <span class="text-white font-bold">contact</span>, <span class="text-white font-bold">clear</span>',
  skills: 'Languages: Python, Java, JavaScript, SQL | Web: HTML, CSS, React | AI/ML: TensorFlow, Keras, NumPy, Pandas, Deep Learning, NLP | Tools: Git, GitHub, Streamlit, Jupyter, VS Code',
  projects: '1) Language Detection System (RNN, 98% acc)  |  2) Currency Converter (Live API, GitHub Pages)  |  3) University Management System (Core Java 11+ CLI, 19 passing tests)',
  education: 'Haldia Institute of Technology — B.Tech CSE (AI & ML), 2023–2027, CGPA: 8.59/10 | De Nobili School — Class XII: 90.50% (2022), Class X: 89% (2020)',
  certifications: '• Generative AI Training Program — QSpiders  |  • Java 17 Masterclass — Udemy',
  contact: 'Email: <span class="text-crimson font-bold">akumar57226@gmail.com</span> | Location: Haldia, West Bengal, India'
};

terminalForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const raw = terminalInput.value.trim();
  const cmd = raw.toLowerCase();
  if (!cmd) return;

  if (cmd === 'clear') {
    terminalOutput.innerHTML = '<p class="text-gray-400">Terminal cleared. Type <span class="text-white font-bold">help</span> to list commands.</p>';
  } else {
    const echo = document.createElement('p');
    echo.innerHTML = `<span class="text-crimson font-bold">&gt;_</span> <span class="text-white">${raw}</span>`;
    terminalOutput.appendChild(echo);

    const resp = document.createElement('p');
    resp.className = 'text-gray-300 pl-4';
    resp.innerHTML = terminalCommands[cmd] || `Command not found: <span class="text-crimson">${raw}</span>. Type <span class="text-white font-bold">help</span>.`;
    terminalOutput.appendChild(resp);
  }

  terminalInput.value = '';
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
});

// ---------------- Project Deep-Dive Modal ----------------
const projectDetails = {
  'language-detection': {
    category: 'AI & ML / NLP',
    title: 'Language Detection System',
    problem: 'Multilingual text pipelines need fast, accurate language identification before routing content to downstream NLP models or translators.',
    flow: ['Raw Text Input', 'Cleaning & Normalization', 'Tokenization & Padding', 'RNN Classifier (Keras)', 'Streamlit Prediction UI'],
    highlights: [
      'Achieved 98% model accuracy across multilingual text samples.',
      'Built end-to-end preprocessing, training, and evaluation pipeline in Python, TensorFlow, and Keras.',
      'Deployed as an interactive real-time web app using Streamlit; mentored by Aditya Yadav.'
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'NLP', 'Streamlit']
  },
  'currency-converter': {
    category: 'Web Development',
    title: 'Currency Converter',
    problem: 'Users checking international exchange rates need a lightweight, mobile-friendly tool with live conversion and graceful error handling.',
    flow: ['User Amount & Currencies', 'Fetch Live Exchange API', 'Dynamic DOM Update', 'Fallback Error Handling'],
    highlights: [
      'Responsive interface built with vanilla HTML, CSS, and JavaScript.',
      'Integrates live currency exchange API for up-to-date dynamic conversions.',
      'Deployed publicly via GitHub Pages for instant browser access.'
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Exchange API', 'GitHub Pages']
  },
  'university-management': {
    category: 'Core Java CLI',
    title: 'University Management System',
    problem: 'Managing student enrollments, credit-weighted GPAs, and academic records reliably without heavy external database dependencies.',
    flow: ['CLI Menu & Validation', 'OOP Service Layer', 'Java Collections Store', 'CSV Persistence', '19 Self-Tests'],
    highlights: [
      'Modular Core Java 11+ architecture using OOP principles and Java Collections.',
      'Supports enrollment checks, credit-weighted GPA calculation, academic reports, and CSV persistence.',
      'Includes robust input validation, exception handling, and 19 passing dependency-free self-tests.'
    ],
    stack: ['Java 11+', 'OOP', 'Java Collections', 'CSV I/O']
  }
};

const modal = document.getElementById('project-modal');
const closeModalBtn = document.getElementById('close-modal-btn');

function openProjectModal(key) {
  const data = projectDetails[key];
  if (!data) return;
  document.getElementById('modal-category').textContent = data.category;
  document.getElementById('modal-title').textContent = data.title;
  document.getElementById('modal-problem').textContent = data.problem;

  const flowEl = document.getElementById('modal-flow');
  flowEl.innerHTML = data.flow
    .map((step, i) => `<span class="px-3 py-1.5 rounded-lg bg-graphite border border-white/10">${step}</span>${i < data.flow.length - 1 ? '<i class="fa-solid fa-arrow-right text-crimson text-xs"></i>' : ''}`)
    .join('');

  document.getElementById('modal-highlights').innerHTML = data.highlights
    .map(h => `<li class="flex items-start gap-2.5"><i class="fa-solid fa-angle-right text-crimson mt-1"></i><span>${h}</span></li>`)
    .join('');

  document.getElementById('modal-stack').innerHTML = data.stack
    .map(s => `<span class="px-3 py-1 rounded bg-crimson/15 border border-crimson/30 text-xs text-white font-bold">${s}</span>`)
    .join('');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeProjectModal() {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

document.querySelectorAll('.deep-dive-btn').forEach(btn => {
  btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
});
closeModalBtn.addEventListener('click', closeProjectModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeProjectModal();
});

// ---------------- Hero Typewriter Effect ----------------
const roles = [
  'Computer Science Undergraduate',
  'Java & AI/ML Developer',
  'Full-Stack & NLP Enthusiast'
];
let roleIdx = 0;
let charIdx = 0;
let isDeleting = false;
const typeEl = document.getElementById('typewriter-text');

function typeLoop() {
  const current = roles[roleIdx];
  if (!isDeleting) {
    typeEl.textContent = current.substring(0, charIdx + 1);
    charIdx++;
    if (charIdx === current.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typeEl.textContent = current.substring(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
    }
  }
  setTimeout(typeLoop, isDeleting ? 55 : 95);
}
typeLoop();

// ---------------- Scroll Reveal & Skill Bar Animation ----------------
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      const bars = entry.target.querySelectorAll('.skill-bar-fill');
      bars.forEach(bar => {
        bar.style.width = bar.dataset.width || '0%';
      });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// ---------------- Interactive Skill Filtering ----------------
const skillFilterButtons = document.querySelectorAll('.skill-filter-btn');
const skillCards = document.querySelectorAll('.skill-card');

skillFilterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    skillFilterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.skillFilter;

    skillCards.forEach(card => {
      if (filter === 'all' || card.dataset.skillCategory === filter) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---------------- Interactive Project Filtering ----------------
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      const categories = card.dataset.category.split(' ');
      if (filter === 'all' || categories.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---------------- One-Click Copy Email + Toast ----------------
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
let toastTimer;

function showToast(msg) {
  toastMessage.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

document.getElementById('copy-email-btn').addEventListener('click', () => {
  const email = 'akumar57226@gmail.com';
  const tempInput = document.createElement('input');
  tempInput.value = email;
  document.body.appendChild(tempInput);
  tempInput.select();
  try {
    document.execCommand('copy');
    showToast('Email copied: ' + email);
  } catch (err) {
    showToast('Could not copy automatically.');
  }
  document.body.removeChild(tempInput);
});

// ---------------- Contact Form Validation ----------------
const form = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const subject = form.subject.value.trim();
  const message = form.message.value.trim();

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    feedback.textContent = 'Please fill out all fields before sending.';
    feedback.className = 'text-sm rounded-lg px-4 py-3 bg-crimson/15 border border-crimson/40 text-red-200 block';
    return;
  }

  if (!emailRegex.test(email)) {
    feedback.textContent = 'Please enter a valid email address.';
    feedback.className = 'text-sm rounded-lg px-4 py-3 bg-crimson/15 border border-crimson/40 text-red-200 block';
    return;
  }

  feedback.textContent = `Thanks, ${name}! Your message has been validated and recorded. You can also reach me directly at akumar57226@gmail.com.`;
  feedback.className = 'text-sm rounded-lg px-4 py-3 bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 block';
  showToast('Message sent successfully!');
  form.reset();
});

// ---------------- Subtle Animated Red Particle Canvas ----------------
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}

function initParticles() {
  particles = [];
  const count = Math.min(Math.floor(window.innerWidth / 24), 55);
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.8 + 0.8
    });
  }
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 30, 30, 0.45)';
    ctx.fill();

    for (let j = i + 1; j < particles.length; j++) {
      const p2 = particles[j];
      const dx = p.x - p2.x;
      const dy = p.y - p2.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(255, 30, 30, ${0.12 * (1 - dist / 130)})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}

window.addEventListener('resize', () => {
  resizeCanvas();
  initParticles();
});

window.addEventListener('load', () => {
  resizeCanvas();
  initParticles();
  drawParticles();
});
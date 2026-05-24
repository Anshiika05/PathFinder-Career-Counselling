const PROFILES = [
  {
    id: "civilservices", title: "Civil Services & Governance", icon: "🏛️",
    desc: "Shape public policy, lead district administration, and create systemic change through India's most prestigious career track.",
    skills: ["General Studies", "Essay Writing", "Analytical Reasoning", "Constitutional Law"],
    salary: "₹56,100+ base · Grade A officer perks, housing & authority", companies: "UPSC IAS/IPS/IFS, UPPSC, BPSC, SDM, DM-level governance",
    roadmap: [
      { phase: "Phase 1 · Foundation", focus: "NCERT Class 6–12 across History, Geography, Polity & Economics. Build a strong baseline before anything else." },
      { phase: "Phase 2 · Core GS Mastery", focus: "Deep-dive into Indian Polity (Laxmikanth), Economy, Environment & Current Affairs via The Hindu editorial tracking." },
      { phase: "Phase 3 · Answer Writing", focus: "Daily 250-word answer practice. Structured essays. UPSC Previous Year Question analysis for pattern recognition." }
    ],
    resources: [{ name: "ClearIAS — Structured Free Prep", url: "https://www.clearias.com/" }, { name: "Insights on India — Answer Writing Daily", url: "https://www.insightsonindia.com/" }]
  },
  {
    id: "banking", title: "Banking & Financial Services", icon: "📊",
    desc: "Drive India's financial engine through data analysis, commercial operations, and regulatory compliance at leading institutions.",
    skills: ["Quantitative Aptitude", "Data Interpretation", "Reasoning", "Financial Awareness"],
    salary: "₹4.5–8.2 LPA · Officer Scale + PF, medical & housing", companies: "SBI PO/Clerk, IBPS, RBI Grade B, HDFC, ICICI lateral",
    roadmap: [
      { phase: "Phase 1 · Speed & Accuracy", focus: "Master calculation shortcuts, percentage tricks, syllogisms, and DI table reading under time pressure." },
      { phase: "Phase 2 · Banking Awareness", focus: "RBI monetary policy, banking terms, current financial news, and awareness of flagship govt schemes." },
      { phase: "Phase 3 · Mock Test Grind", focus: "Full-length IBPS/SBI mock series daily. Sectional analysis. Identify weak topics and target them surgically." }
    ],
    resources: [{ name: "BankersAdda — Free Exam Prep", url: "https://www.bankersadda.com/" }, { name: "Oliveboard — Free Mock Tests", url: "https://www.oliveboard.in/" }]
  },
  {
    id: "healthcare", title: "Healthcare & Allied Sciences", icon: "🩺",
    desc: "Serve communities through clinical expertise, diagnostic skills, and patient-centred care across India's growing health sector.",
    skills: ["Medical Biochemistry", "Patient Ethics", "Diagnostics", "Anatomy & Physiology"],
    salary: "₹3.2–7.0 LPA · Government hospital roles offer pension + security", companies: "Apollo, Max Healthcare, AIIMS networks, State Health Depts",
    roadmap: [
      { phase: "Phase 1 · Credentials", focus: "Complete B.Sc Nursing / B.Pharma / MLT / Radiology programs as your primary academic foundation." },
      { phase: "Phase 2 · Clinical Internship", focus: "Hands-on rotations in ICU, OPD, diagnostic labs. Real patient interaction builds irreplaceable competence." },
      { phase: "Phase 3 · Licensing & Jobs", focus: "Register with State Nursing/Pharmacy Councils. Apply through NHM and hospital recruitment portals." }
    ],
    resources: [{ name: "Khan Academy — Health & Medicine", url: "https://www.khanacademy.org/science/health-and-medicine" }, { name: "NPTEL — Medical Technology Courses", url: "https://nptel.ac.in/" }]
  },
  {
    id: "webdev", title: "Full-Stack Software Development", icon: "💻",
    desc: "Build the digital products used by millions — from startup MVPs to enterprise platforms — using modern web technologies.",
    skills: ["JavaScript / React", "Node.js", "SQL & Databases", "System Design"],
    salary: "₹4.0–10.5 LPA · Remote-friendly, freelance upside unlimited", companies: "TCS, Infosys, Razorpay, local SaaS startups, global remote",
    roadmap: [
      { phase: "Phase 1 · Web Foundations", focus: "HTML semantics, responsive CSS, Flexbox/Grid. Build 5 real pages. No shortcuts here — it pays off." },
      { phase: "Phase 2 · JavaScript Mastery", focus: "Async JS, APIs, DOM manipulation. Then React for component thinking. Build a project at each stage." },
      { phase: "Phase 3 · Full Stack", focus: "Node.js + Express backend, SQL/MongoDB, deploy to Vercel/Railway. Portfolio of 3 live apps is your resume." }
    ],
    resources: [{ name: "freeCodeCamp — Full Web Certification", url: "https://www.freecodecamp.org/" }, { name: "The Odin Project — Complete Curriculum", url: "https://www.theodinproject.com/" }]
  },
  {
    id: "design", title: "UI/UX & Digital Design", icon: "✦",
    desc: "Craft products people love by blending visual intuition with user psychology — one of the fastest-growing creative careers in India.",
    skills: ["Figma", "Visual Hierarchy", "User Research", "Interaction Design"],
    salary: "₹3.5–8.5 LPA · Agencies, startups, freelance portfolio income", companies: "Design studios, product startups, branding agencies, Toptal",
    roadmap: [
      { phase: "Phase 1 · Visual Grammar", focus: "Color theory, typography, grid systems, spacing rules. Study great apps daily — dissect what makes them work." },
      { phase: "Phase 2 · Figma Proficiency", focus: "Components, auto-layout, prototyping, dev handoff. Recreate existing apps from scratch to build muscle memory." },
      { phase: "Phase 3 · Portfolio Case Studies", focus: "3 end-to-end UX case studies with research, wireframes, and final UI. This IS your interview when applying." }
    ],
    resources: [{ name: "UX Planet — Industry Guides", url: "https://uxplanet.org/" }, { name: "Figma Official Learning Resources", url: "https://help.figma.com/hc/en-us/categories/360002048993" }]
  }
];

const QUESTIONS = [
  { depth: 1, depthLabel: "Warm-up 🌱", title: "It's Saturday morning — zero plans, zero obligations. What sounds most like your perfect afternoon?", options: [{ text: "🗞️  Reading about current events, politics, or something happening in the world", value: "civilservices" }, { text: "📈  Checking market news, solving a puzzle, or playing with numbers", value: "banking" }, { text: "🌿  Helping someone feel better — maybe a family member, friend, or neighbour", value: "healthcare" }, { text: "🖥️  Tinkering with a new app, building something on my laptop, or watching coding tutorials", value: "webdev" }, { text: "🎨  Sketching ideas, rearranging things, or obsessing over how something looks", value: "design" }] },
  { depth: 2, depthLabel: "Getting warmer ☀️", title: "A friend asks for your help. Which kind of problem makes you feel genuinely useful?", options: [{ text: "📜  Understanding a confusing government form, rights, or civic process", value: "civilservices" }, { text: "💰  Figuring out their finances, budgeting, or a tricky maths situation", value: "banking" }, { text: "💊  Explaining a health concern, symptom, or medical question in plain terms", value: "healthcare" }, { text: "🔧  Fixing their phone, laptop, or helping them understand a technical tool", value: "webdev" }, { text: "🖼️  Making their presentation, profile, or anything visual actually look good", value: "design" }] },
  { depth: 3, depthLabel: "Thinking deeper 🔍", title: "You're watching a documentary. Which kind of story genuinely keeps you hooked till the end?", options: [{ text: "🏗️  How a bureaucrat changed an entire district's fate against all odds", value: "civilservices" }, { text: "📉  How a country's economy collapsed or recovered — the inside story", value: "banking" }, { text: "🦠  How scientists or doctors cracked a mysterious epidemic", value: "healthcare" }, { text: "⚡  How two people in a garage built a company that changed the internet", value: "webdev" }, { text: "🎭  How a designer or filmmaker made something iconic from pure creative vision", value: "design" }] },
  { depth: 4, depthLabel: "Real talk 🤔", title: "Ten years from now — which version of your working life would make you feel most proud?", options: [{ text: "🏛️  I held a position of public trust and made a visible difference in people's lives", value: "civilservices" }, { text: "📊  I mastered my craft and built financial stability and professional credibility", value: "banking" }, { text: "🏥  I was part of someone's recovery — I literally helped people live better", value: "healthcare" }, { text: "🌐  Something I built is live on the internet and real people use it every day", value: "webdev" }, { text: "🏆  My work is displayed somewhere — a product, a brand, a visual that people admire", value: "design" }] },
  { depth: 5, depthLabel: "The deep one 🌊", title: "When the day gets hard and you're questioning everything — what's the reason that keeps you going?", options: [{ text: "⚖️  Knowing that my role serves something bigger than myself — the system, the people, the nation", value: "civilservices" }, { text: "🔐  Building a stable, secure future — for myself and the people who depend on me", value: "banking" }, { text: "❤️  The direct, human impact of what I do — someone's life is better because I showed up", value: "healthcare" }, { text: "🧩  The satisfaction of solving a hard problem and watching the solution actually work", value: "webdev" }, { text: "✨  Creating beauty and clarity out of chaos — making something that didn't exist before", value: "design" }] }
];

let currentIdx = 0, answers = [];

const $ = id => document.getElementById(id);
const el = {
  landing: $('landing'), wizard: $('wizard'), results: $('results'), startBtn: $('startBtn'),
  exitBtn: $('exitBtn'), retakeBtn: $('retakeBtn'), prevBtn: $('prevBtn'), nextBtn: $('nextBtn'),
  stepPill: $('stepPill'), card: $('questionCard'), title: $('questionTitle'), group: $('optionsGroup'),
  depthBar: $('depthBar'), depthLabel: $('depthLabel'), dots: $('progressDots'),
  rankings: $('rankingsContainer'), detail: $('detailView')
};

el.startBtn.addEventListener('click', () => { el.landing.style.display = 'none'; el.wizard.classList.add('active'); loadStep(0); });
el.exitBtn.addEventListener('click', reset);
el.retakeBtn.addEventListener('click', reset);
el.prevBtn.addEventListener('click', () => currentIdx > 0 && loadStep(currentIdx - 1));
el.nextBtn.addEventListener('click', () => currentIdx < QUESTIONS.length - 1 ? loadStep(currentIdx + 1) : showResults());

function reset() {
  answers = []; currentIdx = 0;
  el.results.classList.remove('active'); el.wizard.classList.remove('active');
  el.landing.style.display = '';
}

function loadStep(idx) {
  currentIdx = idx; const q = QUESTIONS[idx];
  el.stepPill.textContent = `QUESTION ${idx + 1} OF ${QUESTIONS.length}`;

  el.depthBar.querySelectorAll('.depth-pip').forEach((p, i) => p.classList.toggle('lit', i < q.depth));
  el.depthLabel.textContent = q.depthLabel;

  el.dots.querySelectorAll('.progress-dot').forEach((d, i) => {
    d.className = 'progress-dot' + (i < idx ? ' done' : i === idx ? ' active' : '');
  });

  el.card.style.animation = 'none'; void el.card.offsetHeight; el.card.style.animation = '';
  el.title.textContent = q.title; el.group.innerHTML = '';

  q.options.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn' + (answers[idx] === opt.value ? ' selected' : '');
    btn.innerHTML = `<div class="opt-radio"><div class="opt-radio-inner"></div></div><span>${opt.text}</span>`;
    btn.addEventListener('click', () => {
      el.group.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected'); answers[idx] = opt.value; el.nextBtn.disabled = false;
    });
    el.group.appendChild(btn);
  });

  el.prevBtn.disabled = idx === 0;
  el.nextBtn.disabled = !answers[idx];
  el.nextBtn.textContent = idx === QUESTIONS.length - 1 ? 'See My Matches →' : 'Next →';
}

function showResults() {
  el.wizard.classList.remove('active'); el.results.classList.add('active');
  const scores = Object.fromEntries(PROFILES.map(p => [p.id, 0]));
  answers.forEach(a => scores[a] !== undefined && (scores[a] += 20));
  const ranked = Object.keys(scores).map(id => ({ id, score: scores[id] })).sort((a, b) => b.score - a.score);
  renderRankings(ranked);
}

function renderRankings(ranked) {
  el.rankings.innerHTML = '';
  ranked.forEach((r, i) => {
    const p = PROFILES.find(x => x.id === r.id), score = Math.max(r.score, 5), card = document.createElement('div');
    card.className = 'rank-card' + (i === 0 ? ' active' : '');
    card.innerHTML = `<div class="rank-top"><div class="rank-icon">${p.icon}</div><div class="rank-name">${p.title}</div></div>
      <div class="rank-bar-wrap"><div class="rank-bar-track"><div class="rank-bar-fill" style="width:${score}%"></div></div><div class="rank-pct">${score}%</div></div>`;
    card.addEventListener('click', () => {
      document.querySelectorAll('.rank-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active'); renderDetail(p.id);
    });
    el.rankings.appendChild(card);
  });
  renderDetail(ranked[0].id);
}

function renderDetail(id) {
  const p = PROFILES.find(x => x.id === id);
  el.detail.innerHTML = `
    <div class="detail-head"><div class="detail-icon">${p.icon}</div><div><div class="detail-title">${p.title}</div><div class="detail-desc">${p.desc}</div></div></div>
    <div class="detail-meta">
      <div><div class="meta-block-label">Core Skills</div><div class="skill-chips">${p.skills.map(s => `<span class="skill-chip">${s}</span>`).join('')}</div></div>
      <div><div class="meta-block-label">Salary & Employers</div><div class="meta-val"><strong>💰 ${p.salary}</strong><br/><span style="font-size:12px;color:var(--text-muted);margin-top:4px;display:block">${p.companies}</span></div></div>
    </div>
    <div class="detail-bottom">
      <div><div class="section-label">Preparation Roadmap</div>${p.roadmap.map(r => `<div class="roadmap-item"><div class="roadmap-dot"></div><div class="roadmap-phase">${r.phase}</div><div class="roadmap-focus">${r.focus}</div></div>`).join('')}</div>
      <div><div class="section-label">Free Resources</div>${p.resources.map(r => `<a class="resource-link" href="${r.url}" target="_blank" rel="noopener"><span class="resource-name">${r.name}</span><span class="resource-arrow">↗</span></a>`).join('')}</div>
    </div>`;
}
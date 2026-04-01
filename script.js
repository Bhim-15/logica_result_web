// ─── Team Data ────────────────────────────────────────────
const teams = [
  { sr: 1,  name: "Shine Solutions",                     college: "TSSM PVPIT College Bavdhan, Pune" },
  { sr: 2,  name: "Team NOD3",                           college: "Sahakar Maharshi Shankarrao Mohite-Patil Institute of Technology & Research" },
  { sr: 3,  name: "Vasudev",                             college: "JSPM's RSCOE" },
  { sr: 4,  name: "TRINITY",                             college: "JSPM's RSCOE" },
  { sr: 5,  name: "IOT Based Food Spoilage Detection",   college: "Pimpri Chinchwad Polytechnic" },
  { sr: 6,  name: "ICYWALL",                             college: "PES Modern College of Engineering" },
  { sr: 7,  name: "Fast Learner",                        college: "JSPM's Rajarshi Shahu College of Engineering" },
  { sr: 8,  name: "DARSS",                               college: "JSPMs RSCOE, Tathawade" },
  { sr: 9,  name: "InfinixNova",                         college: "Vishwakarma University" },
  { sr: 10, name: "Team Nova",                           college: "Pimpri Chinchwad College of Engineering, Nigdi" },
  { sr: 11, name: "Martin",                              college: "JSPM RSCOE" },
  { sr: 12, name: "Interceptor",                         college: "Dr. D. Y. Patil College of Engineering, Akurdi" },
  { sr: 13, name: "The Quadzillas",                      college: "JSPM's RSCOE" },
  { sr: 14, name: "TripNavigator",                       college: "Pimpri Chinchwad Polytechnic" },
  { sr: 15, name: "Team Untitled",                       college: "JSPM's RSCOE" },
  { sr: 16, name: "TalkTech Titans",                     college: "JSPM's Rajarshi Shahu College of Engineering, Tathawade, Pune" },
  { sr: 17, name: "Techinnovators",                      college: "D.Y. Patil Ambi" },
  { sr: 18, name: "Code_Crafters",                       college: "JSPM Rajarshi Shahu College of Engineering" },
  { sr: 19, name: "Team GramVartha",                     college: "D Y Patil College of Engineering, Akurdi, Pune" },
  { sr: 20, name: "Team TechX",                          college: "JSPM's RSCOE" },
  { sr: 21, name: "TechNova",                            college: "Pune Vidyarthi Griha's College of Engineering and Technology" },
  { sr: 22, name: "404 Green Not Found",                 college: "D. Y. Patil College of Engineering, Akurdi" },
  { sr: 23, name: "Bits N' Bytes",                       college: "JSPM Rajarshi Shahu College of Engineering, Tathawade" },
  { sr: 24, name: "ClustRAI",                            college: "JSPM Rajarshi Shahu College of Engineering, Tathawade" },
  { sr: 25, name: "Team APEX",                           college: "JSPM RSCOE" },
];

// Team icons pool
const icons = ["💡", "⚙️", "🚀", "🤖", "🌐", "💻", "🔬", "⚡", "🛡️", "🧠",
                "🔭", "🎯", "🔗", "🌿", "📡", "💎", "🔐", "🧬", "🏆", "🌍",
                "🎮", "🔋", "🛰️", "🧩", "👑"];

// ─── Particles ────────────────────────────────────────────
(function initParticles() {
  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  let W, H, particles = [];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 1.5 + 0.3;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -(Math.random() * 0.4 + 0.1);
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? "0,198,255" : "0,114,255";
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
      ctx.fill();
    }
  }

  function init() {
    resize();
    particles = Array.from({ length: 120 }, () => new Particle());
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }

  window.addEventListener("resize", resize);
  init();
  loop();
})();

// ─── Counter Animation ────────────────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const start = performance.now();
  function step(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(ease * target);
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counters = document.querySelectorAll(".stat-num");
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

// ─── Build College Filter ─────────────────────────────────
const colleges = [...new Set(teams.map(t => t.college))].sort();
const sel = document.getElementById("collegeFilter");
colleges.forEach(c => {
  const opt = document.createElement("option");
  opt.value = c;
  opt.textContent = c.length > 45 ? c.slice(0, 44) + "…" : c;
  sel.appendChild(opt);
});

// ─── Render Cards ─────────────────────────────────────────
const grid   = document.getElementById("cardsGrid");
const noRes  = document.getElementById("noResults");
const rcCount = document.getElementById("resultCount");

function renderCards(list) {
  grid.innerHTML = "";
  list.forEach((t, i) => {
    const card = document.createElement("div");
    card.className = "team-card";
    card.style.animationDelay = `${i * 0.04}s`;
    card.innerHTML = `
      <span class="card-sr">#${String(t.sr).padStart(2, "0")}</span>
      <div class="card-icon">${icons[t.sr - 1] || "💡"}</div>
      <div class="card-team">${t.name}</div>
      <div class="card-divider"></div>
      <div class="card-college">${t.college}</div>
      <div class="card-badge">✓ &nbsp;Qualified — Round 2</div>
    `;
    grid.appendChild(card);
  });

  const shown = list.length;
  rcCount.textContent = shown === teams.length
    ? `Showing all ${shown} teams`
    : `Showing ${shown} of ${teams.length} teams`;

  noRes.classList.toggle("hidden", shown > 0);
  grid.classList.toggle("hidden", shown === 0);
}

// ─── Filter Logic ─────────────────────────────────────────
function applyFilter() {
  const q = document.getElementById("searchInput").value.toLowerCase().trim();
  const college = sel.value;
  const filtered = teams.filter(t => {
    const matchQ = !q ||
      t.name.toLowerCase().includes(q) ||
      t.college.toLowerCase().includes(q);
    const matchC = !college || t.college === college;
    return matchQ && matchC;
  });
  renderCards(filtered);
}

document.getElementById("searchInput").addEventListener("input", applyFilter);
sel.addEventListener("change", applyFilter);

// ─── Card Hover Tilt Effect ───────────────────────────────
document.addEventListener("mousemove", (e) => {
  const cards = document.querySelectorAll(".team-card");
  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top  + rect.height / 2;
    const dx = (e.clientX - cx) / rect.width;
    const dy = (e.clientY - cy) / rect.height;
    const dist = Math.sqrt(dx*dx + dy*dy);
    if (dist < 0.9) {
      const tiltX = dy * 6;
      const tiltY = -dx * 6;
      card.style.transform = `translateY(-6px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
    } else {
      card.style.transform = "";
    }
  });
});

// ─── Initial Render ───────────────────────────────────────
renderCards(teams);

/* ============================================================
   3 BROTHERS ESPRESSO — INTERACTIONS
   ============================================================ */

// ============================================================
// COFFEE DATA — single source of truth for the Glass Box
// All prices in USD. Per 12oz / 340g bag.
// ============================================================
const COFFEES = {
  "finca-luna": {
    lot_id: "LOT_2026-A",
    farm_name: "Finca Luna",
    producer: "María & José Restrepo",
    region: "Huila, Colombia",
    altitude: "1,820 MASL",
    varietal: "Caturra · Pink Bourbon",
    process: "Washed · 36 hr ferment",
    harvest: "Oct 2025",
    cert: "Regenerative · Organic",
    cupping: "87.5",
    notes: "Generational family farm. Shaded under native guamo trees. 100% of premium paid above C-market reinvested into wet-mill upgrades.",
    flavor: "red currant, white peach, brown sugar, jasmine finish",
    roast_id: "PROF_LUNA-MED",
    tasting: { body: 70, acidity: 85, sweetness: 88, balance: 82, clean_cup: 90 },
    tasting_nums: { body: "7.0", acidity: "8.5", sweetness: "8.8", balance: "8.2", clean_cup: "9.0" },
    // Roast curve: [time_seconds, temp_C]
    roast_curve: [
      [0, 195], [30, 130], [60, 105], [90, 112], [120, 125], [150, 138],
      [180, 152], [210, 164], [240, 174], [270, 184], [300, 192], [330, 198],
      [360, 203], [390, 207], [420, 210], [450, 213], [480, 215], [510, 217],
      [540, 219], [558, 220], [600, 221], [660, 222], [714, 222.5]
    ],
    events: [
      { t: 30, label: "CHARGE",      time: "00:30" },
      { t: 252, label: "YELLOW",     time: "04:12" },
      { t: 558, label: "FIRST_CRACK",time: "09:18" },
      { t: 714, label: "DROP",       time: "11:54" },
    ],
    waterfall: [
      { label: "FARMGATE",  amt: 6.40, color: "var(--cyan)" },
      { label: "EXPORT",    amt: 1.20, color: "var(--cyan-dim)" },
      { label: "IMPORT",    amt: 0.85, color: "var(--cyan-dim)" },
      { label: "ROAST",     amt: 2.40, color: "var(--sienna)" },
      { label: "PACKAGING", amt: 1.10, color: "var(--sienna)" },
      { label: "CO-OP",     amt: 4.05, color: "var(--sienna-dim)" },
      { label: "RETAIL",    amt: 16.00, color: "var(--bone)" },
    ],
  },
  "kibirizi": {
    lot_id: "LOT_2026-B",
    farm_name: "Kibirizi Washing Station",
    producer: "Coopérative de Kibirizi (412 members)",
    region: "Kayanza, Burundi",
    altitude: "1,750 MASL",
    varietal: "Red Bourbon",
    process: "Fully washed · double soak",
    harvest: "Jul 2025",
    cert: "Regenerative",
    cupping: "88.0",
    notes: "412-member cooperative. Premium of $0.85/lb above FOB benchmark distributed via second-payment in March.",
    flavor: "blackcurrant, lime zest, dark chocolate, syrupy body",
    roast_id: "PROF_KIB-LIGHT",
    tasting: { body: 75, acidity: 92, sweetness: 80, balance: 86, clean_cup: 88 },
    tasting_nums: { body: "7.5", acidity: "9.2", sweetness: "8.0", balance: "8.6", clean_cup: "8.8" },
    roast_curve: [
      [0, 195], [30, 128], [60, 102], [90, 110], [120, 124], [150, 136],
      [180, 149], [210, 161], [240, 171], [270, 180], [300, 188], [330, 195],
      [360, 200], [390, 204], [420, 207], [450, 210], [480, 212], [510, 214],
      [540, 215], [565, 215.8], [600, 216.5], [624, 217]
    ],
    events: [
      { t: 30, label: "CHARGE",      time: "00:30" },
      { t: 234, label: "YELLOW",     time: "03:54" },
      { t: 540, label: "FIRST_CRACK",time: "09:00" },
      { t: 624, label: "DROP",       time: "10:24" },
    ],
    waterfall: [
      { label: "FARMGATE",  amt: 5.85, color: "var(--cyan)" },
      { label: "EXPORT",    amt: 1.40, color: "var(--cyan-dim)" },
      { label: "IMPORT",    amt: 0.95, color: "var(--cyan-dim)" },
      { label: "ROAST",     amt: 2.40, color: "var(--sienna)" },
      { label: "PACKAGING", amt: 1.10, color: "var(--sienna)" },
      { label: "CO-OP",     amt: 4.30, color: "var(--sienna-dim)" },
      { label: "RETAIL",    amt: 16.00, color: "var(--bone)" },
    ],
  },
  "el-tigre": {
    lot_id: "LOT_2026-C",
    farm_name: "Finca El Tigre",
    producer: "Fernando López",
    region: "Chiapas, Mexico",
    altitude: "1,520 MASL",
    varietal: "Marsellesa · Geisha (5%)",
    process: "Honey · 8-day dry",
    harvest: "Feb 2026",
    cert: "Bird-Friendly · Organic",
    cupping: "86.0",
    notes: "Single-producer farm at the edge of El Triunfo Biosphere. 70% shade canopy. We pay $0.60/lb above Fair Trade minimum.",
    flavor: "milk chocolate, almond, baked apple, cane sugar",
    roast_id: "PROF_TIGRE-MED",
    tasting: { body: 88, acidity: 65, sweetness: 90, balance: 84, clean_cup: 82 },
    tasting_nums: { body: "8.8", acidity: "6.5", sweetness: "9.0", balance: "8.4", clean_cup: "8.2" },
    roast_curve: [
      [0, 195], [30, 132], [60, 108], [90, 116], [120, 130], [150, 143],
      [180, 156], [210, 168], [240, 178], [270, 188], [300, 196], [330, 202],
      [360, 207], [390, 212], [420, 215], [450, 218], [480, 220], [510, 222],
      [540, 223], [570, 224], [600, 225], [620, 225.5], [660, 226], [732, 227]
    ],
    events: [
      { t: 30, label: "CHARGE",      time: "00:30" },
      { t: 270, label: "YELLOW",     time: "04:30" },
      { t: 570, label: "FIRST_CRACK",time: "09:30" },
      { t: 732, label: "DROP",       time: "12:12" },
    ],
    waterfall: [
      { label: "FARMGATE",  amt: 5.20, color: "var(--cyan)" },
      { label: "EXPORT",    amt: 0.90, color: "var(--cyan-dim)" },
      { label: "IMPORT",    amt: 0.65, color: "var(--cyan-dim)" },
      { label: "ROAST",     amt: 2.40, color: "var(--sienna)" },
      { label: "PACKAGING", amt: 1.10, color: "var(--sienna)" },
      { label: "CO-OP",     amt: 5.75, color: "var(--sienna-dim)" },
      { label: "RETAIL",    amt: 16.00, color: "var(--bone)" },
    ],
  },
};

// ============================================================
// CLOCK + BATCH ID
// ============================================================
function updateClock() {
  const el = document.getElementById("clock");
  if (!el) return;
  const now = new Date();
  const h = String(now.getUTCHours()).padStart(2, "0");
  const m = String(now.getUTCMinutes()).padStart(2, "0");
  const s = String(now.getUTCSeconds()).padStart(2, "0");
  el.textContent = `${h}:${m}:${s}`;
}
setInterval(updateClock, 1000);
updateClock();

(function setBatchId() {
  const el = document.getElementById("batch-id");
  if (!el) return;
  const now = new Date();
  const yy = String(now.getUTCFullYear()).slice(-2);
  const doy = Math.floor((now - new Date(now.getUTCFullYear(), 0, 0)) / 86400000);
  el.textContent = `B${yy}${String(doy).padStart(3, "0")}-04`;
})();

// ============================================================
// ANIMATED COUNTERS (hero readouts)
// ============================================================
function animateCounter(el) {
  const target = parseFloat(el.dataset.counter);
  const suffix = el.dataset.suffix || "";
  const duration = 1400;
  const start = performance.now();
  const isInt = Number.isInteger(target);

  function step(now) {
    const t = Math.min(1, (now - start) / duration);
    // easeOutCubic
    const eased = 1 - Math.pow(1 - t, 3);
    const v = target * eased;
    el.textContent = (isInt ? Math.round(v) : v.toFixed(1)) + suffix;
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Trigger counters when the hero enters view
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.querySelectorAll("[data-counter]").forEach(animateCounter);
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.2 });
const heroEl = document.querySelector(".hero");
if (heroEl) counterObserver.observe(heroEl);

// ============================================================
// WATERFALL CHART
// ============================================================
function renderWaterfall(coffee) {
  const wrap = document.getElementById("waterfall");
  if (!wrap) return;
  wrap.innerHTML = "";
  const max = Math.max(...coffee.waterfall.map(b => b.amt));

  coffee.waterfall.forEach((b, i) => {
    const bar = document.createElement("div");
    bar.className = "waterfall__bar";
    bar.title = `${b.label}: $${b.amt.toFixed(2)}`;

    const amount = document.createElement("div");
    amount.className = "waterfall__amount";
    amount.textContent = `$${b.amt.toFixed(2)}`;

    const col = document.createElement("div");
    col.className = "waterfall__col";
    col.style.setProperty("--c", b.color);
    col.style.height = "0%";

    const label = document.createElement("div");
    label.className = "waterfall__label";
    label.textContent = b.label;

    bar.appendChild(amount);
    bar.appendChild(col);
    bar.appendChild(label);
    wrap.appendChild(bar);

    // animate in
    requestAnimationFrame(() => {
      setTimeout(() => {
        col.style.height = `${(b.amt / max) * 100}%`;
      }, i * 60);
    });
  });
}

// ============================================================
// ROAST CURVE CHART (SVG)
// ============================================================
function renderRoastChart(coffee) {
  const svg = document.getElementById("roast-chart");
  if (!svg) return;
  while (svg.firstChild) svg.removeChild(svg.firstChild);

  const W = 600, H = 300;
  const PAD_L = 36, PAD_R = 8, PAD_T = 12, PAD_B = 28;
  const innerW = W - PAD_L - PAD_R;
  const innerH = H - PAD_T - PAD_B;

  const curve = coffee.roast_curve;
  const tMax = Math.max(...curve.map(p => p[0]));
  const tempMin = 100;
  const tempMax = 230;

  const x = (t) => PAD_L + (t / tMax) * innerW;
  const y = (temp) => PAD_T + (1 - (temp - tempMin) / (tempMax - tempMin)) * innerH;

  const NS = "http://www.w3.org/2000/svg";

  // Grid lines (horizontal)
  const tempTicks = [120, 150, 180, 210];
  tempTicks.forEach(temp => {
    const line = document.createElementNS(NS, "line");
    line.setAttribute("x1", PAD_L);
    line.setAttribute("x2", W - PAD_R);
    line.setAttribute("y1", y(temp));
    line.setAttribute("y2", y(temp));
    line.setAttribute("stroke", "rgba(245,245,240,0.06)");
    line.setAttribute("stroke-width", "1");
    line.setAttribute("stroke-dasharray", "2 4");
    svg.appendChild(line);

    const label = document.createElementNS(NS, "text");
    label.setAttribute("x", 4);
    label.setAttribute("y", y(temp) + 3);
    label.setAttribute("fill", "rgba(245,245,240,0.4)");
    label.setAttribute("font-family", "JetBrains Mono, monospace");
    label.setAttribute("font-size", "9");
    label.setAttribute("letter-spacing", "0.06em");
    label.textContent = temp;
    svg.appendChild(label);
  });

  // X-axis time ticks
  const timeTicks = [0, 180, 360, 540, 720];
  timeTicks.forEach(t => {
    if (t > tMax) return;
    const line = document.createElementNS(NS, "line");
    line.setAttribute("x1", x(t));
    line.setAttribute("x2", x(t));
    line.setAttribute("y1", PAD_T);
    line.setAttribute("y2", H - PAD_B);
    line.setAttribute("stroke", "rgba(245,245,240,0.04)");
    line.setAttribute("stroke-width", "1");
    line.setAttribute("stroke-dasharray", "2 4");
    svg.appendChild(line);

    const mins = Math.floor(t / 60), secs = t % 60;
    const label = document.createElementNS(NS, "text");
    label.setAttribute("x", x(t));
    label.setAttribute("y", H - 12);
    label.setAttribute("fill", "rgba(245,245,240,0.4)");
    label.setAttribute("font-family", "JetBrains Mono, monospace");
    label.setAttribute("font-size", "9");
    label.setAttribute("letter-spacing", "0.06em");
    label.setAttribute("text-anchor", "middle");
    label.textContent = `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;
    svg.appendChild(label);
  });

  // Path (smoothed)
  let d = "";
  curve.forEach((p, i) => {
    const cmd = i === 0 ? "M" : "L";
    d += `${cmd}${x(p[0]).toFixed(2)},${y(p[1]).toFixed(2)} `;
  });

  // Glow underlay path
  const glowPath = document.createElementNS(NS, "path");
  glowPath.setAttribute("d", d);
  glowPath.setAttribute("fill", "none");
  glowPath.setAttribute("stroke", "#40E0D0");
  glowPath.setAttribute("stroke-width", "6");
  glowPath.setAttribute("stroke-opacity", "0.18");
  glowPath.setAttribute("stroke-linejoin", "round");
  glowPath.setAttribute("stroke-linecap", "round");
  svg.appendChild(glowPath);

  // Main path with stroke-dash animation
  const path = document.createElementNS(NS, "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", "#40E0D0");
  path.setAttribute("stroke-width", "1.6");
  path.setAttribute("stroke-linejoin", "round");
  path.setAttribute("stroke-linecap", "round");
  svg.appendChild(path);

  const length = path.getTotalLength();
  path.style.strokeDasharray = length;
  path.style.strokeDashoffset = length;
  path.style.transition = "stroke-dashoffset 1.4s cubic-bezier(0.22, 1, 0.36, 1)";
  requestAnimationFrame(() => {
    path.style.strokeDashoffset = "0";
  });

  // Event markers
  coffee.events.forEach((ev, i) => {
    const cx = x(ev.t);
    // Find nearest curve point's temp
    const pt = curve.reduce((acc, p) =>
      Math.abs(p[0] - ev.t) < Math.abs(acc[0] - ev.t) ? p : acc, curve[0]);
    const cy = y(pt[1]);

    const ring = document.createElementNS(NS, "circle");
    ring.setAttribute("cx", cx);
    ring.setAttribute("cy", cy);
    ring.setAttribute("r", "5");
    ring.setAttribute("fill", "none");
    ring.setAttribute("stroke", "#40E0D0");
    ring.setAttribute("stroke-width", "1");
    ring.setAttribute("opacity", "0");
    svg.appendChild(ring);

    const dot = document.createElementNS(NS, "circle");
    dot.setAttribute("cx", cx);
    dot.setAttribute("cy", cy);
    dot.setAttribute("r", "2.5");
    dot.setAttribute("fill", "#40E0D0");
    dot.setAttribute("opacity", "0");
    svg.appendChild(dot);

    setTimeout(() => {
      ring.setAttribute("opacity", "1");
      dot.setAttribute("opacity", "1");
      ring.style.transition = "all 0.6s ease";
      dot.style.transition = "opacity 0.4s ease";
    }, 1400 + i * 100);
  });
}

// ============================================================
// UPDATE THE DASHBOARD WHEN A COFFEE IS SELECTED
// ============================================================
function updateField(name, value) {
  document.querySelectorAll(`[data-field="${name}"]`).forEach(el => {
    el.textContent = value;
  });
}

function selectCoffee(key) {
  const c = COFFEES[key];
  if (!c) return;

  // Update farm fields
  updateField("lot_id", c.lot_id);
  updateField("farm_name", c.farm_name);
  updateField("producer", c.producer);
  updateField("region", c.region);
  updateField("altitude", c.altitude);
  updateField("varietal", c.varietal);
  updateField("process", c.process);
  updateField("harvest", c.harvest);
  updateField("cert", c.cert);
  updateField("cupping", c.cupping);
  updateField("notes", `"${c.notes}"`);
  updateField("flavor", c.flavor);
  updateField("roast_id", c.roast_id);

  // Tasting bars
  const tastingEl = document.querySelector('[data-field="tasting"]');
  if (tastingEl) {
    const rows = tastingEl.querySelectorAll("li");
    const order = ["body", "acidity", "sweetness", "balance", "clean_cup"];
    rows.forEach((row, i) => {
      const k = order[i];
      const bar = row.querySelector(".tasting__bar i");
      const num = row.querySelector(".tasting__num");
      if (bar) bar.style.setProperty("--v", c.tasting[k] + "%");
      if (num) num.textContent = c.tasting_nums[k];
    });
  }

  // Charts
  renderWaterfall(c);
  renderRoastChart(c);

  // Tab state
  document.querySelectorAll(".coffee-tab").forEach(t => {
    const active = t.dataset.coffee === key;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });
}

// Bind tab clicks
document.querySelectorAll(".coffee-tab").forEach(tab => {
  tab.addEventListener("click", () => selectCoffee(tab.dataset.coffee));
});

// ============================================================
// SCROLL REVEAL
// ============================================================
const revealTargets = document.querySelectorAll(
  ".section, .pillar, .panel, .process-step, .coop__card, .contact__card"
);
revealTargets.forEach(el => el.classList.add("reveal"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("is-visible");
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

revealTargets.forEach(el => revealObserver.observe(el));

// ============================================================
// INIT — render the dashboard with the default coffee
// ============================================================
// Wait one tick so layout is settled, then render charts.
window.addEventListener("DOMContentLoaded", () => {
  selectCoffee("finca-luna");
});

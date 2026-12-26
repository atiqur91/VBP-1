/* Vision Business Park · XBOW Arena — Local Data & Interactive Logic */

const RATE = { G: 40000, F: 30000 };
const RENT = { G: 150, F: 123 };
const FLOOR = { G: "ground floor", F: "first floor" };

const STORE = {
  "Jockey": {
    t: "Inside the 6,249 sq ft Puma · Levi's · Jockey store, Tower D, ground floor",
    a: 6248.68,
    f: "G",
    image: "assets/arena_front.jpg"
  },
  "Octave": {
    t: "The 2,000 sq ft Octave store, Tower D, ground floor",
    a: 2000,
    f: "G",
    image: "assets/occupied.jpg"
  },
  "Levi's": {
    t: "Inside the 6,249 sq ft Puma · Levi's · Jockey store, Tower D, ground floor",
    a: 6248.68,
    f: "G",
    image: "assets/plaza.jpg"
  },
  "Chicago Pizza": {
    t: "Tower B, ground floor. Three shops to choose from.",
    u: [["B-23", 809], ["B-16", 585.56], ["B-17", 417]],
    f: "G",
    image: "assets/plaza.jpg"
  },
  "Hypermarket": {
    t: "Tower C, ground floor",
    f: "G",
    image: "assets/occupied.jpg"
  },
  "Food court": {
    t: "The 10,000 sq ft food court, Tower C, first floor",
    a: 10000,
    f: "F",
    image: "assets/arena_front.jpg"
  }
};

const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const cr = (n) => "₹" + (n / 10000000).toFixed(2).replace(/\.?0+$/, "") + " crore";

/* Hero Video Autoplay — trimmed pure Vision Business Park & XBOW Arena clip */
function initHeroVideo() {
  const v = document.getElementById("bgv");
  if (!v) return;
  const playNow = () => {
    v.muted = true;
    const p = v.play();
    if (p && p.catch) p.catch(() => {});
  };
  playNow();
  v.addEventListener("canplay", playNow);
}

/* Sticky header + Scroll-to-top circular progress ring */
function initScrollChrome() {
  const header = document.getElementById("siteHeader");
  const topBtn = document.getElementById("scrollTop");
  const ring = document.getElementById("progressRing");
  const circumference = 2 * Math.PI * 22;
  if (ring) {
    ring.style.strokeDasharray = `${circumference}`;
    ring.style.strokeDashoffset = `${circumference}`;
  }

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle("scrolled", y > 60);
    if (topBtn) topBtn.classList.toggle("visible", y > 380);
    if (ring) {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(1, y / docH) : 0;
      ring.style.strokeDashoffset = `${circumference * (1 - pct)}`;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (topBtn) {
    topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

/* Mobile drawer */
function initMobileDrawer() {
  const openBtn = document.getElementById("menuOpen");
  const closeBtn = document.getElementById("menuClose");
  const drawer = document.getElementById("mobileDrawer");
  if (!openBtn || !drawer) return;
  openBtn.addEventListener("click", () => drawer.classList.add("open"));
  if (closeBtn) closeBtn.addEventListener("click", () => drawer.classList.remove("open"));
  drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => drawer.classList.remove("open")));
}

/* Scroll Reveal (never leaves blank gaps on fast scroll or anchor jumps) */
function initReveal() {
  const els = Array.from(document.querySelectorAll(".reveal"));
  const revealPassed = () => {
    const triggerY = window.innerHeight * 0.96;
    els.forEach((el) => {
      if (el.classList.contains("in")) return;
      if (el.getBoundingClientRect().top < triggerY) el.classList.add("in");
    });
  };
  revealPassed();
  window.addEventListener("scroll", revealPassed, { passive: true });
  window.addEventListener("hashchange", () => setTimeout(revealPassed, 120));
  window.addEventListener("resize", revealPassed, { passive: true });
}

/* Clean Number Counter Roll-Up */
function initCounters() {
  const nums = document.querySelectorAll("[data-count]");
  if (!nums.length) return;
  const run = (el) => {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const decimals = Number(el.dataset.decimals || 0);
    const duration = 1100;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = (decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString("en-IN")) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const check = () => {
    nums.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) run(el);
    });
  };
  check();
  window.addEventListener("scroll", check, { passive: true });
}

/* Redesigned Brand & Budget Interactive Studio */
function initPlanSelector() {
  const tabs = document.querySelectorAll(".brand-card-btn");
  const budgets = document.querySelectorAll(".budget-pill");
  const box = document.getElementById("specContainer");
  if (!tabs.length || !box) return;

  let brand = "Jockey";
  let budgetCr = 2;

  const update = () => {
    const S = STORE[brand];
    const f = S.f;
    const rate = RATE[f];
    const rpm = RENT[f];
    let html = "";

    const tagBrand = document.getElementById("pickedBrandTag");
    const tagBudget = document.getElementById("pickedBudgetTag");
    if (tagBrand) tagBrand.textContent = brand;
    if (tagBudget) tagBudget.textContent = `₹${budgetCr} crore`;

    if (S.u) {
      let fit = 0;
      html += `<div class="verdict-box">
        <div class="verdict-tag">${brand} · Tower B, Ground Floor</div>
        <div class="verdict-text">Chicago Pizza shops you can own</div>
      </div><div class="unit-list" style="margin-bottom:16px;">`;
      S.u.forEach((u) => {
        const price = u[1] * rate;
        const ok = budgetCr && price <= budgetCr * 10000000;
        if (ok) fit++;
        html += `<div class="unit-row${ok ? " fit" : ""}">
          <div><strong>Shop ${u[0]} · ${Math.round(u[1]).toLocaleString("en-IN")} sq ft</strong>${ok ? `<small style="color:var(--brand);font-weight:700;">In your budget</small>` : `<small>Above ₹${budgetCr} crore budget</small>`}</div>
          <div class="price">${cr(price)}<small>rent about ${inr(u[1] * rpm)} a month</small></div>
        </div>`;
      });
      if (budgetCr && !fit) {
        html += `<div class="unit-row warn"><span>Your budget</span><span>The smallest shop is ${cr(S.u[2][1] * rate)}</span></div>`;
      }
      html += `<div class="unit-row"><span>Basis</span><strong>${inr(rate)} / sq ft; rent ${inr(rpm)} / sq ft a month, indicative</strong></div></div>`;
    } else {
      let money = budgetCr * 10000000;
      let area = money / rate;
      let whole = false;
      if (S.a && area >= S.a) {
        area = S.a;
        money = area * rate;
        whole = true;
      }
      const rent = area * rpm;
      html += `<div class="verdict-box">
        <div class="verdict-tag">${brand} · ${FLOOR[f]}</div>
        <div class="verdict-text">${whole ? `The whole ${brand} space is <b>${Math.round(area).toLocaleString("en-IN")} sq ft</b>, about ${cr(money)}.` : `₹${budgetCr} crore buys about <b>${Math.round(area).toLocaleString("en-IN")} sq ft</b> of the ${brand} shop.`}</div>
      </div>
      <div class="kpi-trio">
        <div class="kpi-card"><span>Price / sq ft</span><strong>${inr(rate)}</strong></div>
        <div class="kpi-card accent"><span>Monthly rent</span><strong>~${inr(rent)}</strong></div>
        <div class="kpi-card"><span>Yearly rent</span><strong>~${inr(rent * 12)}</strong></div>
      </div>`;
      if (f === "G") {
        html += `<div class="compare-strip"><span>At ₹75,000 / sq ft (nearby asking rate)</span><strong>only ${Math.round(money / 75000).toLocaleString("en-IN")} sq ft</strong></div>`;
      }
      html += `<div class="spec-note" style="margin:0 0 18px;"><strong>Rent basis:</strong> ${inr(rpm)} / sq ft a month, indicative. ${S.t}.</div>`;
    }

    box.innerHTML = html;

    const img = document.getElementById("specImg");
    const badgeTitle = document.getElementById("badgeTitle");
    const badgeSub = document.getElementById("badgeSub");
    if (badgeTitle) badgeTitle.textContent = brand;
    if (badgeSub) badgeSub.textContent = S.t;
    if (img && img.getAttribute("src") !== S.image) {
      img.style.opacity = "0.35";
      setTimeout(() => { img.src = S.image; img.style.opacity = "1"; }, 140);
    }

    const isNri = document.body.dataset.mode === "nri";
    const waText = isNri
      ? `Hi, I am an NRI and want details of a ${brand} shop at Vision Business Park. My budget is about Rs ${budgetCr} crore.`
      : `Hi, I want details of a ${brand} shop at Vision Business Park. My budget is about Rs ${budgetCr} crore.`;
    const waBtn = document.getElementById("specWaBtn");
    if (waBtn) {
      waBtn.href = `https://wa.me/918076040030?text=${encodeURIComponent(waText)}`;
      waBtn.textContent = "Chat with us on WhatsApp";
    }
    const reqBtn = document.getElementById("specSubmitBtn");
    if (reqBtn) reqBtn.textContent = `Send me the ${brand} shop details`;
  };

  tabs.forEach((t) => {
    t.addEventListener("click", () => {
      tabs.forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      brand = t.dataset.brand;
      update();
    });
  });

  budgets.forEach((b) => {
    b.addEventListener("click", () => {
      budgets.forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      budgetCr = Number(b.dataset.budget);
      update();
    });
  });

  update();
}

/* Gallery filter tabs */
function initGallery() {
  const btns = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".gallery-item");
  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      btns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      items.forEach((item) => {
        const match = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("hidden", !match);
      });
    });
  });
}

/* Request Form (preview toast + dynamic WhatsApp prefill) */
function initRequestForm() {
  const form = document.getElementById("requestForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = (document.getElementById("reqName")?.value || "").trim();
    const phone = (document.getElementById("reqPhone")?.value || "").trim();
    const cc = document.getElementById("qcc")?.value || "";
    const msg = document.getElementById("reqMsg");
    if (name.length < 2) {
      msg.textContent = "Please enter your name.";
      msg.className = "form-msg show err";
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < (cc ? 7 : 10)) {
      msg.textContent = "Please enter a valid 10-digit mobile number.";
      msg.className = "form-msg show err";
      return;
    }
    const isNri = document.body.dataset.mode === "nri";
    msg.textContent = isNri
      ? `Thank you, ${name}. Our NRI desk will call or WhatsApp you (India time, 9 am to 9 pm) with the unit, price, lease terms and a video walkthrough slot.`
      : `Thank you, ${name}. Our sales manager will call you within 30 minutes (10 am to 7 pm) with the available units and prices.`;
    msg.className = "form-msg show ok";
  });
}

/* Auto-select NRI country code from browser timezone */
function initCountryCode() {
  const el = document.getElementById("qcc");
  if (!el) return;
  try {
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const M = {
      "Asia/Riyadh": "966", "Asia/Dubai": "971", "Asia/Muscat": "968",
      "Asia/Kuwait": "965", "Asia/Qatar": "974", "Asia/Bahrain": "973",
      "Asia/Kolkata": "91", "Asia/Calcutta": "91", "Europe/London": "44", "Asia/Singapore": "65"
    };
    if (M[z]) el.value = M[z];
  } catch (e) {}
}

document.addEventListener("DOMContentLoaded", () => {
  initHeroVideo();
  initScrollChrome();
  initMobileDrawer();
  initReveal();
  initCounters();
  initPlanSelector();
  initGallery();
  initRequestForm();
  initCountryCode();
});

// Renders content from data.js into whichever page is open, and runs the mobile menu.
// Each render function does nothing if its target element is not on the page.

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]);

const $ = (id) => document.getElementById(id);

const ICON_CHECK =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// ---------- Shared: email links ----------
// Any element with data-email gets the site email as its text and mailto link.
function renderEmails() {
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = `mailto:${SITE.email}`;
    if (a.dataset.email === "text") a.textContent = SITE.email;
  });
}

// ---------- Home: social links ----------
function renderSocials() {
  const el = $("social-links");
  if (!el) return;
  const links = [
    ["Facebook", SITE.facebook],
    ["Instagram", SITE.instagram],
    ["LinkedIn", SITE.linkedin],
  ].filter(([, url]) => url);
  el.innerHTML = links
    .map(([label, url]) => `<li><a class="pill" href="${esc(url)}" target="_blank" rel="noopener">${label}</a></li>`)
    .join("");
}

// ---------- Home: events ----------
function renderEvents() {
  const section = $("events");
  const el = $("events-list");
  if (!section || !el) return;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const upcoming = EVENTS
    .map((e) => ({ ...e, d: new Date(e.date + "T00:00:00") }))
    .filter((e) => e.d >= today)
    .sort((a, b) => a.d - b.d);

  if (!upcoming.length) {
    section.hidden = true;
    return;
  }
  section.hidden = false;

  el.innerHTML = upcoming.map((e) => {
    // Month-first, as on the old site: "NOVEMBER 28, 2026".
    const date = e.d
      .toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })
      .toUpperCase();
    const cta = e.link
      ? `<a class="pill pill-small" href="${esc(e.link)}" target="_blank" rel="noopener">RSVP</a>`
      : "";
    return `
      <article class="event">
        <h3>${esc(e.title)}</h3>
        <dl class="event-meta">
          <div>
            <dt><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span class="sr-only">When</span></dt>
            <dd>${esc(date)}${e.time ? `<br>${esc(e.time)}` : ""}</dd>
          </div>
          <div>
            <dt><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.6-6-10a6 6 0 1 1 12 0c0 4.4-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg><span class="sr-only">Where</span></dt>
            <dd class="strong">${esc(e.location)}</dd>
          </div>
        </dl>
        ${cta}
      </article>`;
  }).join("");
}

// ---------- Committee ----------
function renderElection() {
  const el = $("election");
  if (!el) return;
  if (!ELECTION.show) {
    el.hidden = true;
    return;
  }
  el.hidden = false;
  $("election-title").textContent = ELECTION.title;
  $("election-tagline").textContent = ELECTION.tagline;
  $("election-vote").href = ELECTION.voteUrl;
  $("election-announcements").href = ELECTION.announcementsUrl;
}

function memberCard(m, variant, i) {
  const badge =
    variant === "exec"
      ? `<p class="role-badge${i === 0 ? " role-badge-lead" : ""}">${esc(m.role)}</p>`
      : `<p class="member-role">${esc(m.role)}</p>`;
  return `
    <li class="member member-${variant}">
      <p class="member-thai" lang="th">${esc(m.thai)}</p>
      <h3 class="member-name">${esc(m.name)}</h3>
      ${badge}
    </li>`;
}

function renderCommittee() {
  const exec = $("exec-list");
  if (!exec) return;
  exec.innerHTML = EXECUTIVES.map((m, i) => memberCard(m, "exec", i)).join("");
  $("working-list").innerHTML = WORKING_GROUP.map((m, i) => memberCard(m, "working", i)).join("");
  $("reps-list").innerHTML = UNI_REPS.map((m) => `
    <li class="member member-rep">
      <p class="code-badge">${esc(m.code)}</p>
      <p class="member-thai" lang="th">${esc(m.thai)}</p>
      <h3 class="member-name">${esc(m.name)}</h3>
      <p class="member-role">${esc(m.role)}</p>
    </li>`).join("");
  document.querySelectorAll("[data-committee-year]").forEach((n) => (n.textContent = COMMITTEE_YEAR));
  const c = $("constitution-link");
  if (c) c.href = SITE.constitution;
}

// ---------- About ----------
function renderAbout() {
  const soc = $("structure-societies");
  if (!soc) return;
  soc.innerHTML = SOCIETIES.map((s) => `
    <li class="society">
      <strong>${esc(s.label)}</strong>
      <span>${esc(s.society)}</span>
    </li>`).join("");
  $("umbrella-meta").textContent = ORG.umbrellaMeta;
  $("nonmember-label").textContent = ORG.nonMemberPartnersLabel;
  $("nonmember-list").textContent = ORG.nonMemberPartners.join(" · ");
  $("org-name").textContent = ORG.registeredName;
  $("org-inc").textContent = ORG.incorporationNumber;
  $("org-abn").textContent = ORG.abn;
}

// ---------- Membership ----------
function renderApply() {
  const el = $("apply-list");
  if (!el) return;
  el.innerHTML = SOCIETIES.map((s) => `
    <li class="apply-card">
      <div class="apply-top">
        <p class="apply-code">${esc(s.code)}</p>
        <h3>${esc(s.university)}</h3>
      </div>
      <div class="apply-bottom">
        <span class="tag">${esc(s.society)}</span>
        ${s.applyUrl
          ? `<a href="${esc(s.applyUrl)}" target="_blank" rel="noopener">Contact to apply<span class="sr-only"> (${esc(s.society)}, opens in a new tab)</span></a>`
          : `<a href="mailto:${esc(s.email)}">Contact to apply<span class="sr-only"> (email ${esc(s.society)})</span></a>`}
      </div>
    </li>`).join("");
}

// ---------- Partnership ----------
function tierCards(tiers) {
  return tiers.map((t) => `
    <li class="tier tier-${esc(t.style)}">
      <div class="tier-head">
        <p class="tier-name">${esc(t.tier)}</p>
        <p class="tier-label">Monetary</p>
        <p class="tier-amount">${esc(t.amount)}</p>
        ${t.inKind ? `<p class="tier-inkind">${esc(t.inKind)}</p>` : ""}
      </div>
      <ul class="tier-perks">
        ${t.perks.map((p) => `<li>${ICON_CHECK}<span>${esc(p)}</span></li>`).join("")}
      </ul>
    </li>`).join("");
}

function renderTiers() {
  const ev = $("event-tiers");
  if (ev) ev.innerHTML = tierCards(EVENT_TIERS);
  const an = $("annual-tiers");
  if (an) an.innerHTML = tierCards(ANNUAL_TIERS);
}

// ---------- Contact ----------
function renderContact() {
  const el = $("contact-societies");
  if (!el) return;
  const byLabel = Object.fromEntries(SOCIETIES.map((s) => [s.label, s]));
  el.innerHTML = CONTACT_ORDER.map((k) => byLabel[k]).filter(Boolean).map((s) => `
    <li>
      <img src="${esc(s.crest)}" alt="${esc(s.university)} crest" loading="lazy" height="52">
      <a href="mailto:${esc(s.email)}">${esc(s.email)}</a>
    </li>`).join("");
}

// ---------- Footer (every page) ----------
function renderFooter() {
  const sp = $("footer-sponsors");
  if (sp) {
    sp.innerHTML = SPONSORS.map((s) => {
      const img = `<img src="${esc(s.logo)}" alt="${esc(s.name)}" loading="lazy">`;
      return `<li>${s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${img}</a>` : img}</li>`;
    }).join("");
  }
  const seal = $("footer-seal");
  if (seal) {
    seal.src = ENDORSEMENT.logo;
    seal.alt = `Seal of ${ENDORSEMENT.name.replace(/^the /, "")}`;
  }
  const en = $("footer-endorser");
  if (en) en.textContent = ENDORSEMENT.name;
}

// ---------- Membership: Thai Foodie Map ----------
// Leaflet (free, OpenStreetMap tiles, no API key) is only downloaded when the
// page has a map and data.js lists at least one restaurant.
const LEAFLET = {
  css: ["https://unpkg.com/leaflet@1.9.4/dist/leaflet.css", "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="],
  js: ["https://unpkg.com/leaflet@1.9.4/dist/leaflet.js", "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo="],
};

function renderMap() {
  const wrap = $("thai-eats");
  const el = $("thai-eats-map");
  if (!wrap || !el || typeof RESTAURANTS === "undefined") return;

  const places = RESTAURANTS.map((r) => {
    const [lat, lng] = String(r.coords ?? "").split(",").map(Number);
    return { ...r, lat, lng };
  }).filter((r) => Number.isFinite(r.lat) && Number.isFinite(r.lng));
  if (!places.length) return;
  wrap.hidden = false;

  const css = document.createElement("link");
  css.rel = "stylesheet";
  [css.href, css.integrity] = LEAFLET.css;
  css.crossOrigin = "";
  document.head.append(css);

  const js = document.createElement("script");
  [js.src, js.integrity] = LEAFLET.js;
  js.crossOrigin = "";
  js.onload = () => {
    const map = L.map(el, { scrollWheelZoom: false });
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    const pins = places.map((r) => {
      const directions = `https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`;
      return L.marker([r.lat, r.lng], { title: r.name }).addTo(map).bindPopup(`
        <strong class="map-pop-name">${esc(r.name)}</strong>
        ${r.address ? `<span class="map-pop-addr">${esc(r.address)}</span>` : ""}
        ${r.deal ? `<span class="map-pop-deal">${esc(r.deal)}</span>` : ""}
        <a href="${esc(directions)}" target="_blank" rel="noopener">Get directions</a>`);
    });
    if (pins.length === 1) map.setView(pins[0].getLatLng(), 15);
    else map.fitBounds(L.featureGroup(pins).getBounds(), { padding: [40, 40] });
  };
  js.onerror = () => { wrap.hidden = true; };
  document.head.append(js);
}

// ---------- Mobile nav ----------
function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = $("nav-links");
  if (!toggle || !links) return;
  const close = () => {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  };
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && links.classList.contains("open")) {
      close();
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 900px)").addEventListener("change", close);
}

// ---------- Scroll reveal (inner pages) ----------
// Cards fade up as they scroll into view, one after another within each group.
// The home page has its own top-down load animation in styles.css instead.
const REVEAL = [
  ".block-h2", ".body-blue", ".icon-card", ".umbrella", ".society", ".nonmember", ".endorsed-bar",
  ".org-table", ".group-label", ".member", ".doc-card", ".callout", ".apply-card", ".note",
  ".steps li", ".partner-box", ".partner-benefits li", ".map-note", ".tier", ".cta",
].join(",");

function setupReveal() {
  if (document.body.classList.contains("page-home")) return;
  if (!("IntersectionObserver" in window)) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("is-visible");
      io.unobserve(el);
      // Once shown, drop the reveal classes so hover effects run without the stagger delay.
      const done = (e) => {
        if (e.target !== el) return;
        el.removeEventListener("transitionend", done);
        el.classList.remove("reveal", "is-visible");
        el.style.removeProperty("--i");
      };
      el.addEventListener("transitionend", done);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 });

  document.querySelectorAll(REVEAL).forEach((el) => {
    const group = [...el.parentElement.children].filter((c) => c.matches(REVEAL));
    el.style.setProperty("--i", Math.min(group.indexOf(el), 6));
    el.classList.add("reveal");
    io.observe(el);
  });
}

// ---------- Header shadow once the page scrolls ----------
function setupHeaderShadow() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("scrolled", window.scrollY > 4);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

renderEmails();
renderSocials();
renderEvents();
renderElection();
renderCommittee();
renderAbout();
renderApply();
renderTiers();
renderContact();
renderMap();
renderFooter();
setupNav();
setupReveal();
setupHeaderShadow();

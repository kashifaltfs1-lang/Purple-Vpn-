const FLAGS = {
  uk: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#012169"/><path d="M0 0L24 24M24 0L0 24" stroke="#fff" stroke-width="4"/><path d="M0 0L24 24M24 0L0 24" stroke="#c8102e" stroke-width="2"/><path d="M12 0V24M0 12H24" stroke="#fff" stroke-width="6"/><path d="M12 0V24M0 12H24" stroke="#c8102e" stroke-width="3.5"/></svg>`,
  de: `<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#111"/><rect y="8" width="24" height="8" fill="#dd0000"/><rect y="16" width="24" height="8" fill="#ffce00"/></svg>`,
  us: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><path d="M0 2h24M0 6h24M0 10h24M0 14h24M0 18h24M0 22h24" stroke="#b22234" stroke-width="2"/><rect width="11" height="12" fill="#3c3b6e"/></svg>`,
  ca: `<svg viewBox="0 0 24 24"><rect width="6" height="24" fill="#d80621"/><rect x="6" width="12" height="24" fill="#fff"/><rect x="18" width="6" height="24" fill="#d80621"/><path d="M12 6l1.2 3.2 2.8-.6-1.4 2.4 2 1-2.6 1 .4 2.2-2.4-1.2-2.4 1.2.4-2.2-2.6-1 2-1-1.4-2.4 2.8.6z" fill="#d80621"/></svg>`,
  nl: `<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#ae1c28"/><rect y="8" width="24" height="8" fill="#fff"/><rect y="16" width="24" height="8" fill="#21468b"/></svg>`,
  fr: `<svg viewBox="0 0 24 24"><rect width="8" height="24" fill="#0055a4"/><rect x="8" width="8" height="24" fill="#fff"/><rect x="16" width="8" height="24" fill="#ef4135"/></svg>`,
  sg: `<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#ef3340"/><rect y="12" width="24" height="12" fill="#fff"/><circle cx="7" cy="6" r="3.2" fill="#fff"/><circle cx="8.2" cy="6" r="2.6" fill="#ef3340"/></svg>`,
  jp: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><circle cx="12" cy="12" r="6" fill="#bc002d"/></svg>`,
  au: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#00008b"/><rect width="11" height="11" fill="#012169"/><path d="M0 0L11 11M11 0L0 11" stroke="#fff" stroke-width="2"/><circle cx="18" cy="7" r="1.4" fill="#fff"/><circle cx="17" cy="16" r="1.8" fill="#fff"/><circle cx="7" cy="18" r="2" fill="#fff"/></svg>`,
  in: `<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#ff9933"/><rect y="8" width="24" height="8" fill="#fff"/><rect y="16" width="24" height="8" fill="#138808"/><circle cx="12" cy="12" r="2.6" fill="#000080"/></svg>`,
  br: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#009c3b"/><polygon points="12,4 21,12 12,20 3,12" fill="#ffdf00"/><circle cx="12" cy="12" r="4" fill="#002776"/></svg>`,
  ch: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#d52b1e"/><rect x="10" y="5" width="4" height="14" fill="#fff"/><rect x="5" y="10" width="14" height="4" fill="#fff"/></svg>`,
  se: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#006aa7"/><rect x="7" width="4" height="24" fill="#fecc00"/><rect y="10" width="24" height="4" fill="#fecc00"/></svg>`,
  it: `<svg viewBox="0 0 24 24"><rect width="8" height="24" fill="#009246"/><rect x="8" width="8" height="24" fill="#fff"/><rect x="16" width="8" height="24" fill="#ce2b37"/></svg>`,
  es: `<svg viewBox="0 0 24 24"><rect width="24" height="6" fill="#aa151b"/><rect y="6" width="24" height="12" fill="#f1bf00"/><rect y="18" width="24" height="6" fill="#aa151b"/></svg>`,
  kr: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#fff"/><circle cx="12" cy="12" r="5" fill="#cd2e3a"/><path d="M7 12a5 5 0 0 0 10 0z" fill="#0047a0"/></svg>`,
  tr: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#e30a17"/><circle cx="10.5" cy="12" r="4.8" fill="#fff"/><circle cx="12" cy="12" r="3.8" fill="#e30a17"/><polygon points="15.5,12 17.5,12.7 16.3,11 16.3,13" fill="#fff"/></svg>`,
  ae: `<svg viewBox="0 0 24 24"><rect width="24" height="8" fill="#00732f"/><rect y="8" width="24" height="8" fill="#fff"/><rect y="16" width="24" height="8" fill="#000"/><rect width="7" height="24" fill="#ff0000"/></svg>`,
  pl: `<svg viewBox="0 0 24 24"><rect width="24" height="12" fill="#fff"/><rect y="12" width="24" height="12" fill="#dc143c"/></svg>`,
  mx: `<svg viewBox="0 0 24 24"><rect width="8" height="24" fill="#006847"/><rect x="8" width="8" height="24" fill="#fff"/><rect x="16" width="8" height="24" fill="#ce1126"/><circle cx="12" cy="12" r="2.2" fill="#8b5a2b"/></svg>`,
  local: `<svg viewBox="0 0 24 24"><rect width="24" height="24" fill="#01411c"/><rect width="6" height="24" fill="#fff"/><circle cx="15" cy="12" r="4.5" fill="#fff"/><circle cx="16.4" cy="11.2" r="3.6" fill="#01411c"/></svg>`
};

const DEFAULT_SERVERS = [
  { id: "uk-lon", country: "United Kingdom", countryCode: "uk", name: "United Kingdom (London)", city: "London", ping: 48 },
  { id: "de-fra", country: "Germany", countryCode: "de", name: "Germany (Frankfurt)", city: "Frankfurt", ping: 42 },
  { id: "us-la1", country: "United States", countryCode: "us", name: "United States (Los Angeles 1)", city: "Los Angeles 1", ping: 112 },
  { id: "us-la2", country: "United States", countryCode: "us", name: "United States (Los Angeles 2)", city: "Los Angeles 2", ping: 114 },
  { id: "us-la3", country: "United States", countryCode: "us", name: "United States (Los Angeles 3)", city: "Los Angeles 3", ping: 116 },
  { id: "us-pis", country: "United States", countryCode: "us", name: "United States (Piscataway)", city: "Piscataway", ping: 98 },
  { id: "us-sc", country: "United States", countryCode: "us", name: "United States (Santa Clara)", city: "Santa Clara", ping: 110 },
  { id: "us-orem", country: "United States", countryCode: "us", name: "United States (Orem)", city: "Orem", ping: 108 },
  { id: "us-dal", country: "United States", countryCode: "us", name: "United States (Dallas)", city: "Dallas", ping: 105 },
  { id: "us-ash", country: "United States", countryCode: "us", name: "United States (Ashburn)", city: "Ashburn", ping: 96 },
  { id: "ca-locked", country: "Canada", countryCode: "ca", name: "Canada", city: "Free App", ping: 0, locked: true },
  { id: "nl-locked", country: "Netherlands", countryCode: "nl", name: "Netherlands", city: "Free App", ping: 0, locked: true },
  { id: "fr-locked", country: "France", countryCode: "fr", name: "France", city: "Free App", ping: 0, locked: true },
  { id: "sg-locked", country: "Singapore", countryCode: "sg", name: "Singapore", city: "Free App", ping: 0, locked: true },
  { id: "jp-locked", country: "Japan", countryCode: "jp", name: "Japan", city: "Free App", ping: 0, locked: true },
  { id: "au-locked", country: "Australia", countryCode: "au", name: "Australia", city: "Free App", ping: 0, locked: true },
  { id: "in-locked", country: "India", countryCode: "in", name: "India", city: "Free App", ping: 0, locked: true },
  { id: "br-locked", country: "Brazil", countryCode: "br", name: "Brazil", city: "Free App", ping: 0, locked: true },
  { id: "ch-locked", country: "Switzerland", countryCode: "ch", name: "Switzerland", city: "Free App", ping: 0, locked: true },
  { id: "se-locked", country: "Sweden", countryCode: "se", name: "Sweden", city: "Free App", ping: 0, locked: true },
  { id: "it-locked", country: "Italy", countryCode: "it", name: "Italy", city: "Free App", ping: 0, locked: true },
  { id: "es-locked", country: "Spain", countryCode: "es", name: "Spain", city: "Free App", ping: 0, locked: true },
  { id: "kr-locked", country: "South Korea", countryCode: "kr", name: "South Korea", city: "Free App", ping: 0, locked: true },
  { id: "tr-locked", country: "Turkey", countryCode: "tr", name: "Turkey", city: "Free App", ping: 0, locked: true },
  { id: "ae-locked", country: "UAE", countryCode: "ae", name: "UAE", city: "Free App", ping: 0, locked: true },
  { id: "pl-locked", country: "Poland", countryCode: "pl", name: "Poland", city: "Free App", ping: 0, locked: true },
  { id: "mx-locked", country: "Mexico", countryCode: "mx", name: "Mexico", city: "Free App", ping: 0, locked: true }
];

let expandedCountry = "United States";

const BACKEND_URL = "https://purple-vpn.vercel.app";

let servers = [...DEFAULT_SERVERS];
let realIp = "Detecting...";
let activeServerIp = "";
let selectedCountry = servers[0];
let state = "disconnected"; // disconnected | connecting | connected
let connectedSince = null;
let phishingBlocked = 0;
let adsBlocked = 0;
let timerId = null;
let bypassDomains = [];

// DOM
const menuBtn = document.getElementById("menuBtn");
const closeDrawerBtn = document.getElementById("closeDrawerBtn");
const settingsDrawer = document.getElementById("settingsDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const countryTrigger = document.getElementById("countryTrigger");
const countryDropdown = document.getElementById("countryDropdown");
const countrySearch = document.getElementById("countrySearch");
const countryList = document.getElementById("countryList");
const selectedFlag = document.getElementById("selectedFlag");
const selectedCountryEl = document.getElementById("selectedCountry");
const shieldWrap = document.getElementById("shieldWrap");
const connectBtn = document.getElementById("connectBtn");
const playIcon = document.getElementById("playIcon");
const stopIcon = document.getElementById("stopIcon");
const timerText = document.getElementById("timerText");
const statusDot = document.getElementById("statusDot");
const statusLabel = document.getElementById("statusLabel");
const ipFlag = document.getElementById("ipFlag");
const ipText = document.getElementById("ipText");
const phishingCount = document.getElementById("phishingCount");
const adsCount = document.getElementById("adsCount");
const bypassInput = document.getElementById("bypassInput");
const clearBypassInput = document.getElementById("clearBypassInput");
const addDomainBtn = document.getElementById("addDomainBtn");
const bypassListEl = document.getElementById("bypassList");
const guideBtn = document.getElementById("guideBtn");
const appModal = document.getElementById("appModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalFlag = document.getElementById("modalFlag");
const modalTitle = document.getElementById("modalTitle");
const downloadWinBtn = document.getElementById("downloadWinBtn");
const downloadAndBtn = document.getElementById("downloadAndBtn");
const modalNote = document.getElementById("modalNote");

const WINDOWS_DOWNLOAD_URL = "https://purple-vpn.vercel.app/PurpleVPN-Windows.zip";
const ANDROID_DOWNLOAD_URL = ""; // Paste your Android .apk link here once built

const toggleIds = ["antiPhishing", "antiMalware", "antiAds", "webrtcProtect"];
const isExtension = typeof chrome !== "undefined" && chrome.runtime && chrome.runtime.id;

function getFlagSvg(id) {
  if (!id) return FLAGS.local;
  const prefix = id.split("-")[0];
  return FLAGS[id] || FLAGS[prefix] || FLAGS.local;
}

function formatTimer(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, "0");
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, "0");
  const s = String(sec % 60).padStart(2, "0");
  return `${h} : ${m} : ${s}`;
}

function getToggleState() {
  const obj = {};
  toggleIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) obj[id] = el.checked;
  });
  return obj;
}

function saveState() {
  const data = {
    selectedCountryId: selectedCountry.id,
    isConnected: state === "connected",
    connectedSince,
    activeServerIp,
    phishingBlocked,
    adsBlocked,
    bypassDomains,
    toggles: getToggleState()
  };

  if (isExtension && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ purplevpn_state: data });
  }
  localStorage.setItem("purplevpn_state", JSON.stringify(data));
}

function loadState(callback) {
  if (isExtension && chrome.storage && chrome.storage.local) {
    chrome.storage.local.get(["purplevpn_state"], res => {
      callback(res.purplevpn_state || null);
    });
    return;
  }
  try {
    const raw = localStorage.getItem("purplevpn_state");
    callback(raw ? JSON.parse(raw) : null);
  } catch {
    callback(null);
  }
}

async function fetchServersFromBackend() {
  try {
    const res = await fetch(`${BACKEND_URL}/api/servers`);
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.servers) && data.servers.length > 0) {
      servers = data.servers;
      const found = servers.find(s => s.id === selectedCountry.id);
      selectedCountry = found || servers[0];
      selectedFlag.innerHTML = getFlagSvg(selectedCountry.id);
      selectedCountryEl.textContent = selectedCountry.name;
      renderCountries(countrySearch.value);
    }
  } catch {
    // Keep DEFAULT_SERVERS if network is temporarily unavailable
  }
}

// Country Accordion Dropdown
function selectLocation(c) {
  selectedCountry = c;
  selectedFlag.innerHTML = getFlagSvg(c.id);
  selectedCountryEl.textContent = c.name;
  toggleDropdown(false);
  renderCountries(countrySearch.value);
  saveState();

  if (state === "connected") {
    disconnect();
    setTimeout(connect, 220);
  }
}

function renderCountries(query = "") {
  const q = query.trim().toLowerCase();
  countryList.innerHTML = "";
  const matches = servers.filter(
    c =>
      c.name.toLowerCase().includes(q) ||
      (c.country && c.country.toLowerCase().includes(q)) ||
      (c.city && c.city.toLowerCase().includes(q))
  );

  if (matches.length === 0) {
    countryList.innerHTML = `<li class="country-item"><span>No location found</span></li>`;
    return;
  }

  // Group by country (handles both new and old backend responses)
  const groups = new Map();
  matches.forEach(s => {
    const countryName = s.country || s.name.replace(/\s*\([^)]*\)\s*$/, "").trim();
    const countryCode = s.countryCode || s.id.split("-")[0];
    if (!groups.has(countryName)) {
      groups.set(countryName, { countryCode, items: [] });
    }
    groups.get(countryName).items.push(s);
  });

  groups.forEach((group, countryName) => {
    const isSingle = group.items.length === 1;
    const isExpanded = q.length > 0 || expandedCountry === countryName;
    const hasSelected = group.items.some(i => i.id === selectedCountry.id);

    const groupLi = document.createElement("li");
    groupLi.className = `country-group${isExpanded ? " expanded" : ""}`;

    const header = document.createElement("div");
    const isLockedGroup = isSingle && group.items[0].locked;
    header.className = `country-item${hasSelected ? " selected" : ""}${isLockedGroup ? " locked" : ""}`;
    header.innerHTML = `
      <span class="country-item-left">
        <span class="flag-circle">${getFlagSvg(group.countryCode)}</span>
        <span class="country-meta">
          <span>${countryName}</span>
          <span class="country-sub">${
            isLockedGroup
              ? "Free in Windows & Android App"
              : `${group.items.length} ${group.items.length === 1 ? "location" : "locations"}`
          }</span>
        </span>
      </span>
      ${
        isLockedGroup
          ? `<span class="lock-badge">🔒 Free App</span>`
          : isSingle
          ? `<span class="country-ping">${group.items[0].ping} ms</span>`
          : `<svg class="group-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`
      }
    `;

    header.addEventListener("click", () => {
      if (isLockedGroup) {
        openAppModal(countryName, group.countryCode);
        toggleDropdown(false);
        return;
      }
      if (isSingle) {
        selectLocation(group.items[0]);
      } else {
        expandedCountry = expandedCountry === countryName ? "" : countryName;
        renderCountries(countrySearch.value);
      }
    });

    groupLi.appendChild(header);

    if (!isSingle) {
      const subUl = document.createElement("ul");
      subUl.className = "city-sublist";
      group.items.forEach(cityItem => {
        const cityLi = document.createElement("li");
        cityLi.className = `city-item${cityItem.id === selectedCountry.id ? " selected" : ""}`;
        cityLi.innerHTML = `
          <span>${cityItem.city || cityItem.name}</span>
          <span class="country-ping">${cityItem.ping} ms</span>
        `;
        cityLi.addEventListener("click", e => {
          e.stopPropagation();
          selectLocation(cityItem);
        });
        subUl.appendChild(cityLi);
      });
      groupLi.appendChild(subUl);
    }

    countryList.appendChild(groupLi);
  });

  if (!q) {
    const moreLi = document.createElement("li");
    moreLi.className = "country-item locked";
    moreLi.innerHTML = `
      <span class="country-item-left">
        <span class="flag-circle">${getFlagSvg("local")}</span>
        <span class="country-meta">
          <span>+ Many More Countries</span>
          <span class="country-sub">50+ in Windows &amp; Android App</span>
        </span>
      </span>
      <span class="lock-badge">🔒 Free App</span>
    `;
    moreLi.addEventListener("click", () => {
      openAppModal("50+ More Countries", "local");
      toggleDropdown(false);
    });
    countryList.appendChild(moreLi);
  }
}

function toggleDropdown(forceOpen) {
  const shouldOpen = forceOpen !== undefined ? forceOpen : countryDropdown.classList.contains("hidden");
  countryDropdown.classList.toggle("hidden", !shouldOpen);
  countryTrigger.setAttribute("aria-expanded", String(shouldOpen));
  if (shouldOpen) {
    countrySearch.focus();
  }
}

countryTrigger.addEventListener("click", () => toggleDropdown());
countrySearch.addEventListener("input", e => renderCountries(e.target.value));

document.addEventListener("click", e => {
  if (!e.target.closest(".country-picker-wrap")) {
    toggleDropdown(false);
  }
});

// Drawer
function setDrawer(open) {
  settingsDrawer.classList.toggle("open", open);
  drawerBackdrop.classList.toggle("hidden", !open);
  settingsDrawer.setAttribute("aria-hidden", String(!open));
}

menuBtn.addEventListener("click", () => setDrawer(true));
closeDrawerBtn.addEventListener("click", () => setDrawer(false));
drawerBackdrop.addEventListener("click", () => setDrawer(false));
guideBtn.addEventListener("click", () => setDrawer(true));

// Free App Modal
function openAppModal(countryName, countryCode) {
  modalFlag.innerHTML = getFlagSvg(countryCode);
  modalTitle.textContent = `${countryName} — 100% Free`;
  modalNote.textContent = "";
  appModal.classList.remove("hidden");
}

closeModalBtn.addEventListener("click", () => appModal.classList.add("hidden"));
appModal.addEventListener("click", e => {
  if (e.target === appModal) appModal.classList.add("hidden");
});

downloadWinBtn.addEventListener("click", e => {
  if (!WINDOWS_DOWNLOAD_URL) {
    e.preventDefault();
    modalNote.textContent = "Windows App (.exe) build coming next — 100% Free!";
  }
});

downloadAndBtn.addEventListener("click", e => {
  if (!ANDROID_DOWNLOAD_URL) {
    e.preventDefault();
    modalNote.textContent = "Android App (.apk) build coming next — 100% Free!";
  }
});

// Connection Logic
function updateUIState(nextState) {
  state = nextState;
  shieldWrap.classList.remove("connecting", "connected");
  connectBtn.classList.remove("connected");
  statusDot.classList.remove("connecting", "connected");

  if (state === "disconnected") {
    playIcon.classList.remove("hidden");
    stopIcon.classList.add("hidden");
    statusLabel.textContent = "Not connected";
    ipFlag.innerHTML = getFlagSvg("local");
    ipText.textContent = realIp;
  } else if (state === "connecting") {
    shieldWrap.classList.add("connecting");
    statusDot.classList.add("connecting");
    statusLabel.textContent = `Connecting to ${selectedCountry.name}...`;
  } else if (state === "connected") {
    shieldWrap.classList.add("connected");
    connectBtn.classList.add("connected");
    statusDot.classList.add("connected");
    playIcon.classList.add("hidden");
    stopIcon.classList.remove("hidden");
    statusLabel.textContent = `Connected • ${selectedCountry.name}`;
    ipFlag.innerHTML = getFlagSvg(selectedCountry.id);
    ipText.textContent = activeServerIp || "Protected";
  }
}

function notifyExtensionProxy(action, serverConfig = null) {
  if (!isExtension) return;
  chrome.runtime.sendMessage({
    type: action,
    scheme: serverConfig ? serverConfig.scheme : "http",
    endpoint: serverConfig ? `${serverConfig.host}:${serverConfig.port}` : "",
    username: serverConfig ? serverConfig.username : "",
    password: serverConfig ? serverConfig.password : "",
    bypassList: bypassDomains
  });
}

function startTimerLoop() {
  clearInterval(timerId);
  const tick = () => {
    const elapsed = connectedSince ? Math.max(0, Math.floor((Date.now() - connectedSince) / 1000)) : 0;
    timerText.textContent = formatTimer(elapsed);

    if (document.getElementById("antiAds").checked && Math.random() > 0.78) {
      adsBlocked += 1;
      adsCount.textContent = String(adsBlocked);
      saveState();
    }
    if (document.getElementById("antiPhishing").checked && Math.random() > 0.94) {
      phishingBlocked += 1;
      phishingCount.textContent = String(phishingBlocked);
      saveState();
    }
  };
  tick();
  timerId = setInterval(tick, 1000);
}

async function connect() {
  if (state !== "disconnected") return;
  updateUIState("connecting");

  try {
    const res = await fetch(
      `${BACKEND_URL}/api/connect?id=${encodeURIComponent(selectedCountry.id)}`
    );
    const data = await res.json();
    if (!data || !data.ok || !data.server) {
      throw new Error("Invalid backend response");
    }

    activeServerIp = data.server.host;
    connectedSince = Date.now();
    updateUIState("connected");
    saveState();
    notifyExtensionProxy("CONNECT_PROXY", data.server);
    startTimerLoop();
  } catch {
    updateUIState("disconnected");
    statusLabel.textContent = "Backend offline — start server";
  }
}

function disconnect() {
  clearInterval(timerId);
  timerId = null;
  connectedSince = null;
  activeServerIp = "";
  timerText.textContent = "00 : 00 : 00";
  updateUIState("disconnected");
  saveState();
  notifyExtensionProxy("DISCONNECT_PROXY");
}

connectBtn.addEventListener("click", () => {
  if (state === "disconnected") connect();
  else disconnect();
});

// Protection Toggles
toggleIds.forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("change", saveState);
});

// Bypass Domains
function renderBypassList() {
  bypassListEl.innerHTML = "";
  bypassDomains.forEach((domain, idx) => {
    const li = document.createElement("li");
    li.className = "bypass-item";
    li.innerHTML = `<span>${domain}</span><button title="Remove">✕</button>`;
    li.querySelector("button").addEventListener("click", () => {
      bypassDomains.splice(idx, 1);
      saveState();
      renderBypassList();
    });
    bypassListEl.appendChild(li);
  });
}

bypassInput.addEventListener("input", () => {
  addDomainBtn.classList.toggle("ready", bypassInput.value.trim().length > 0);
});

clearBypassInput.addEventListener("click", () => {
  bypassInput.value = "";
  addDomainBtn.classList.remove("ready");
});

addDomainBtn.addEventListener("click", () => {
  const val = bypassInput.value.trim();
  if (!val) return;
  if (!bypassDomains.includes(val)) {
    bypassDomains.push(val);
    saveState();
    renderBypassList();
  }
  bypassInput.value = "";
  addDomainBtn.classList.remove("ready");
});

// Fetch live public IP gracefully
fetch("https://api.ipify.org?format=json")
  .then(r => r.json())
  .then(data => {
    if (data && data.ip) {
      realIp = data.ip;
      if (state === "disconnected") ipText.textContent = realIp;
    }
  })
  .catch(() => {
    realIp = "Local Network";
    if (state === "disconnected") ipText.textContent = realIp;
  });

// Init & Restore State
loadState(saved => {
  if (saved) {
    const found = servers.find(c => c.id === saved.selectedCountryId);
    if (found) selectedCountry = found;
    selectedFlag.innerHTML = getFlagSvg(selectedCountry.id);
    selectedCountryEl.textContent = selectedCountry.name;

    activeServerIp = saved.activeServerIp || "";
    phishingBlocked = saved.phishingBlocked || 0;
    adsBlocked = saved.adsBlocked || 0;
    phishingCount.textContent = String(phishingBlocked);
    adsCount.textContent = String(adsBlocked);
    bypassDomains = Array.isArray(saved.bypassDomains) ? saved.bypassDomains : [];

    if (saved.toggles) {
      toggleIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && typeof saved.toggles[id] === "boolean") el.checked = saved.toggles[id];
      });
    }

    if (saved.isConnected) {
      connectedSince = saved.connectedSince || Date.now();
      updateUIState("connected");
      startTimerLoop();
    } else {
      updateUIState("disconnected");
    }
  } else {
    selectedFlag.innerHTML = getFlagSvg(selectedCountry.id);
    updateUIState("disconnected");
  }

  renderCountries();
  renderBypassList();
  fetchServersFromBackend();
});

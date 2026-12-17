const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 4000;
const SERVERS_PATH = path.join(__dirname, "servers.json");

// Extra countries to bring total up to 20 (unlocked if live proxy found, else locked teaser)
const EXTRA_COUNTRIES = [
  { code: "ca", name: "Canada" },
  { code: "nl", name: "Netherlands" },
  { code: "fr", name: "France" },
  { code: "sg", name: "Singapore" },
  { code: "jp", name: "Japan" },
  { code: "au", name: "Australia" },
  { code: "in", name: "India" },
  { code: "br", name: "Brazil" },
  { code: "ch", name: "Switzerland" },
  { code: "se", name: "Sweden" },
  { code: "it", name: "Italy" },
  { code: "es", name: "Spain" },
  { code: "kr", name: "South Korea" },
  { code: "tr", name: "Turkey" },
  { code: "ae", name: "UAE" },
  { code: "pl", name: "Poland" },
  { code: "mx", name: "Mexico" }
];

let cachedFreeProxies = [];
let lastFetchTime = 0;
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function readStaticServers() {
  const raw = fs.readFileSync(SERVERS_PATH, "utf8");
  return JSON.parse(raw).servers || [];
}

function fetchJson(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { timeout: 6000 }, res => {
        let body = "";
        res.on("data", chunk => (body += chunk));
        res.on("end", () => {
          try {
            resolve(JSON.parse(body));
          } catch (e) {
            reject(e);
          }
        });
      })
      .on("error", reject);
  });
}

async function refreshFreeProxies() {
  if (Date.now() - lastFetchTime < CACHE_TTL_MS && cachedFreeProxies.length > 0) {
    return;
  }
  try {
    const url =
      "https://proxylist.geonode.com/api/proxy-list?limit=80&page=1&sort_by=lastChecked&sort_type=desc&protocols=http";
    const json = await fetchJson(url);
    const list = Array.isArray(json.data) ? json.data : [];
    const seen = new Set();
    const mapped = [];

    for (const item of list) {
      const code = (item.country || "").toLowerCase();
      const meta = EXTRA_COUNTRIES.find(c => c.code === code);
      if (!meta || seen.has(code)) continue;
      seen.add(code);
      mapped.push({
        id: `${code}-free`,
        country: meta.name,
        countryCode: code,
        name: `${meta.name} (${item.city || "Free Node"})`,
        city: item.city || "Free Node",
        ping: Math.min(240, Math.max(45, Math.round(item.latency || 95))),
        scheme: "http",
        host: item.ip,
        port: parseInt(item.port, 10),
        username: "",
        password: "",
        locked: false
      });
    }

    cachedFreeProxies = mapped;
    lastFetchTime = Date.now();
  } catch {
    // Keep previous cache if network fails
  }
}

function getAllServers() {
  const base = readStaticServers().map(s => ({ ...s, locked: false }));
  const presentCodes = new Set(base.map(s => s.countryCode));
  const combined = [...base];

  // Fill remaining up to 20 unique countries as Free App locations
  for (const extra of EXTRA_COUNTRIES) {
    if (presentCodes.size >= 20) break;
    if (!presentCodes.has(extra.code)) {
      presentCodes.add(extra.code);
      combined.push({
        id: `${extra.code}-locked`,
        country: extra.name,
        countryCode: extra.code,
        name: extra.name,
        city: "Free App",
        ping: 0,
        locked: true
      });
    }
  }

  return combined;
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  });
  res.end(JSON.stringify(data));
}

async function handleRequest(req, res) {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    });
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host || "127.0.0.1"}`);

  if (url.pathname === "/" || url.pathname === "/index.html") {
    const htmlPath = path.join(__dirname, "..", "website", "index.html");
    if (fs.existsSync(htmlPath)) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      return fs.createReadStream(htmlPath).pipe(res);
    }
  }

  if (url.pathname === "/PurpleVPN-Extension.zip") {
    const zipPath = path.join(__dirname, "..", "PurpleVPN-Extension.zip");
    if (fs.existsSync(zipPath)) {
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Disposition": "attachment; filename=\"PurpleVPN-Extension.zip\""
      });
      return fs.createReadStream(zipPath).pipe(res);
    }
  }

  if (url.pathname === "/PurpleVPN-Windows.zip") {
    const winZipPath = path.join(__dirname, "..", "PurpleVPN-Windows.zip");
    if (fs.existsSync(winZipPath)) {
      res.writeHead(200, {
        "Content-Type": "application/zip",
        "Content-Disposition": "attachment; filename=\"PurpleVPN-Windows.zip\""
      });
      return fs.createReadStream(winZipPath).pipe(res);
    }
  }

  if (url.pathname === "/api/health") {
    return sendJson(res, 200, { ok: true, service: "PurpleVPN Backend" });
  }

  if (url.pathname === "/api/servers") {
    const servers = getAllServers().map(({ id, country, countryCode, name, city, ping, locked }) => ({
      id,
      country,
      countryCode,
      name,
      city,
      ping,
      locked: Boolean(locked)
    }));
    return sendJson(res, 200, { ok: true, servers });
  }

  if (url.pathname === "/api/connect") {
    const id = url.searchParams.get("id");
    const servers = getAllServers();
    const match = servers.find(s => s.id === id) || servers[0];
    if (!match) {
      return sendJson(res, 404, { ok: false, error: "Server not found" });
    }
    if (match.locked) {
      return sendJson(res, 403, {
        ok: false,
        locked: true,
        error: "Available in Free PurpleVPN App"
      });
    }
    return sendJson(res, 200, {
      ok: true,
      server: {
        id: match.id,
        name: match.name,
        city: match.city,
        scheme: match.scheme,
        host: match.host,
        port: match.port,
        username: match.username || "",
        password: match.password || ""
      }
    });
  }

  return sendJson(res, 404, { ok: false, error: "Not found" });
}

module.exports = handleRequest;

if (require.main === module) {
  const server = http.createServer(handleRequest);
  server.listen(PORT, "0.0.0.0", () => {
    console.log(`PurpleVPN Backend API running at http://127.0.0.1:${PORT}`);
    refreshFreeProxies();
  });
}

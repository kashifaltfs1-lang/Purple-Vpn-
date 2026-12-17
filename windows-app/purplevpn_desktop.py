import http.server
import json
import os
import shutil
import subprocess
import threading
import urllib.request
import webbrowser
import winreg

BACKEND_URL = "https://purple-vpn.vercel.app"
VPNGATE_API = "https://www.vpngate.net/api/iphone/"
INTERNET_SETTINGS = r"Software\Microsoft\Windows\CurrentVersion\Internet Settings"
PORT = 48721


def set_windows_proxy(enable: bool, server: str = ""):
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, INTERNET_SETTINGS, 0, winreg.KEY_SET_VALUE) as key:
        winreg.SetValueEx(key, "ProxyEnable", 0, winreg.REG_DWORD, 1 if enable else 0)
        if enable and server:
            winreg.SetValueEx(key, "ProxyServer", 0, winreg.REG_SZ, server)


APP_HTML = """<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>PurpleVPN — Windows App</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Segoe UI", system-ui, sans-serif;
      background: linear-gradient(180deg, #ffffff 0%, #f6f2ff 100%);
      color: #111827; height: 100vh; display: flex; flex-direction: column;
      justify-content: space-between; padding: 18px 22px; user-select: none;
    }
    .top { display: flex; justify-content: space-between; align-items: center; }
    .brand { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 1.1rem; }
    .brand span { color: #7c3aed; }
    .logo { width: 30px; height: 30px; border-radius: 9px; background: linear-gradient(135deg,#8b5cf6,#6d28d9); color: #fff; display: grid; place-items: center; }
    .badge { background: #f3e8ff; color: #5b21b6; font-size: 0.72rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; }
    select {
      width: 100%; padding: 12px 14px; border-radius: 12px; border: 1px solid #e2e8f0;
      font-size: 0.9rem; font-weight: 600; background: #fff; outline: none; margin-top: 12px;
      box-shadow: 0 6px 18px rgba(15,23,42,0.05);
    }
    .center { text-align: center; }
    .power-wrap { position: relative; width: 170px; height: 170px; margin: 12px auto; display: grid; place-items: center; }
    .halo { position: absolute; inset: 0; border-radius: 42%; background: rgba(124,58,237,0.14); }
    .power-btn {
      position: relative; z-index: 2; width: 92px; height: 92px; border-radius: 50%; border: none;
      background: linear-gradient(145deg,#8b5cf6,#6d28d9); color: #fff; cursor: pointer;
      display: grid; place-items: center; box-shadow: 0 14px 30px rgba(109,40,217,0.38); transition: 0.2s;
    }
    .power-btn.on { background: linear-gradient(145deg,#22c55e,#16a34a); box-shadow: 0 14px 30px rgba(22,163,74,0.38); }
    .timer { font-size: 1.15rem; color: #64748b; letter-spacing: 0.08em; margin-bottom: 6px; }
    .status { font-weight: 700; font-size: 1rem; color: #e11d48; }
    .status.on { color: #16a34a; }
    .sub { font-size: 0.8rem; color: #64748b; margin-top: 4px; }
    .footer { text-align: center; font-size: 0.76rem; color: #64748b; border-top: 1px solid #e5e7eb; padding-top: 10px; }
  </style>
</head>
<body>
  <div>
    <div class="top">
      <div class="brand"><div class="logo">P</div> Purple<span>VPN</span></div>
      <div class="badge">Windows • 100% Free</div>
    </div>
    <select id="srvSelect"><option>Loading servers...</option></select>
  </div>

  <div class="center">
    <div class="power-wrap">
      <div class="halo"></div>
      <button id="powerBtn" class="power-btn">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>
      </button>
    </div>
    <div id="timer" class="timer">00 : 00 : 00</div>
    <div id="status" class="status">● Not connected</div>
    <div id="sub" class="sub">System Proxy Ready</div>
  </div>

  <div class="footer">
    Developed by <strong>Adverty x</strong> • 03275991628 • 03034581115
  </div>

  <script>
    const sel = document.getElementById("srvSelect");
    const btn = document.getElementById("powerBtn");
    const statusEl = document.getElementById("status");
    const subEl = document.getElementById("sub");
    const timerEl = document.getElementById("timer");
    let connected = false, sec = 0, tid = null;

    fetch("/local/servers").then(r => r.json()).then(list => {
      sel.innerHTML = list.map((s, i) => `<option value="${i}">${s.label}</option>`).join("");
    });

    btn.addEventListener("click", async () => {
      if (!connected) {
        statusEl.textContent = "● Connecting...";
        statusEl.style.color = "#f59e0b";
        const res = await fetch(`/local/connect?idx=${sel.value}`).then(r => r.json());
        if (res.ok) {
          connected = true;
          btn.classList.add("on");
          btn.innerHTML = `<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="7" width="10" height="10" rx="2"/></svg>`;
          statusEl.textContent = "● Connected";
          statusEl.classList.add("on");
          statusEl.style.color = "";
          subEl.textContent = res.info;
          sec = 0;
          tid = setInterval(() => {
            sec++;
            const h = String(Math.floor(sec/3600)).padStart(2,"0");
            const m = String(Math.floor((sec%3600)/60)).padStart(2,"0");
            const s = String(sec%60).padStart(2,"0");
            timerEl.textContent = `${h} : ${m} : ${s}`;
          }, 1000);
        } else {
          statusEl.textContent = "● Error: " + res.error;
        }
      } else {
        await fetch("/local/disconnect");
        connected = false;
        clearInterval(tid);
        timerEl.textContent = "00 : 00 : 00";
        btn.classList.remove("on");
        btn.innerHTML = `<svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"><polygon points="8,5 19,12 8,19"/></svg>`;
        statusEl.textContent = "● Not connected";
        statusEl.classList.remove("on");
        subEl.textContent = "System Proxy Cleared";
      }
    });
  </script>
</body>
</html>
"""

SERVERS_CACHE = []


def load_servers():
    global SERVERS_CACHE
    loaded = []
    try:
        with urllib.request.urlopen(f"{BACKEND_URL}/api/servers", timeout=8) as r:
            data = json.loads(r.read().decode("utf-8"))
            for s in data.get("servers", []):
                if not s.get("locked"):
                    loaded.append({"label": f"{s['country']} — {s['city']} ({s['ping']} ms)", "id": s["id"], "type": "backend"})
    except Exception:
        pass
    try:
        with urllib.request.urlopen(VPNGATE_API, timeout=10) as r:
            lines = r.read().decode("utf-8", errors="ignore").splitlines()
            for line in lines[2:]:
                if line.startswith("*") or not line.strip():
                    continue
                cols = line.split(",")
                if len(cols) > 14 and cols[5]:
                    loaded.append({"label": f"{cols[5]} (VPN Gate • {cols[3]} ms)", "ovpn": cols[14], "ip": cols[1], "type": "vpngate"})
                    if len(loaded) >= 45:
                        break
    except Exception:
        pass
    SERVERS_CACHE = loaded


class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self, format, *args):
        pass

    def _json(self, obj):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/":
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(APP_HTML.encode("utf-8"))
        elif self.path == "/local/servers":
            if not SERVERS_CACHE:
                load_servers()
            self._json([{"label": s["label"]} for s in SERVERS_CACHE])
        elif self.path.startswith("/local/connect"):
            idx = int(self.path.split("idx=")[-1]) if "idx=" in self.path else 0
            srv = SERVERS_CACHE[idx]
            if srv["type"] == "backend":
                with urllib.request.urlopen(f"{BACKEND_URL}/api/connect?id={srv['id']}", timeout=8) as r:
                    info = json.loads(r.read().decode("utf-8"))["server"]
                set_windows_proxy(True, f"{info['host']}:{info['port']}")
                self._json({"ok": True, "info": f"Windows Proxy: {info['host']}:{info['port']}"})
            else:
                import base64
                out_dir = os.path.join(os.path.expanduser("~"), "Desktop", "PurpleVPN_Configs")
                os.makedirs(out_dir, exist_ok=True)
                p = os.path.join(out_dir, f"{srv['ip']}.ovpn")
                with open(p, "wb") as f:
                    f.write(base64.b64decode(srv["ovpn"]))
                self._json({"ok": True, "info": f"OpenVPN config saved: {p}"})
        elif self.path == "/local/disconnect":
            set_windows_proxy(False)
            self._json({"ok": True})


def open_app_window():
    url = f"http://127.0.0.1:{PORT}/"
    for browser in ("msedge.exe", "chrome.exe"):
        path = shutil.which(browser) or rf"C:\Program Files (x86)\Microsoft\Edge\Application\{browser}"
        if os.path.exists(path):
            subprocess.Popen([path, f"--app={url}", "--window-size=380,620"])
            return
    webbrowser.open(url)


if __name__ == "__main__":
    threading.Thread(target=load_servers, daemon=True).start()
    srv = http.server.HTTPServer(("127.0.0.1", PORT), Handler)
    threading.Timer(0.6, open_app_window).start()
    srv.serve_forever()

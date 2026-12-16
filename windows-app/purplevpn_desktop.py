import json
import os
import threading
import time
import tkinter as tk
from tkinter import messagebox, ttk
import urllib.request
import winreg

BACKEND_URL = "https://purple-vpn.vercel.app"
VPNGATE_API = "https://www.vpngate.net/api/iphone/"
INTERNET_SETTINGS = r"Software\Microsoft\Windows\CurrentVersion\Internet Settings"


def set_windows_proxy(enable: bool, server: str = ""):
    with winreg.OpenKey(winreg.HKEY_CURRENT_USER, INTERNET_SETTINGS, 0, winreg.KEY_SET_VALUE) as key:
        winreg.SetValueEx(key, "ProxyEnable", 0, winreg.REG_DWORD, 1 if enable else 0)
        if enable and server:
            winreg.SetValueEx(key, "ProxyServer", 0, winreg.REG_SZ, server)


class PurpleVPNApp:
    def __init__(self, root: tk.Tk):
        self.root = root
        self.root.title("PurpleVPN — Windows Desktop (Adverty x)")
        self.root.geometry("420x620")
        self.root.resizable(False, False)
        self.root.configure(bg="#ffffff")

        self.connected = False
        self.start_time = 0
        self.servers = []
        self.selected_server = None

        self._build_ui()
        self._fetch_servers()
        self.root.protocol("WM_DELETE_WINDOW", self._on_close)

    def _build_ui(self):
        # Header
        header = tk.Frame(self.root, bg="#ffffff", pady=14, padx=18)
        header.pack(fill="x")
        tk.Label(header, text="P", bg="#7c3aed", fg="#ffffff", font=("Segoe UI", 12, "bold"), width=3).pack(side="left")
        tk.Label(header, text=" PurpleVPN", bg="#ffffff", fg="#111827", font=("Segoe UI", 14, "bold")).pack(side="left")
        tk.Label(header, text="100% Free", bg="#f3e8ff", fg="#5b21b6", font=("Segoe UI", 9, "bold"), padx=10, pady=3).pack(side="right")

        # Server selector
        sel_frame = tk.Frame(self.root, bg="#faf8ff", padx=18, pady=10)
        sel_frame.pack(fill="x", padx=18, pady=(0, 14))
        tk.Label(sel_frame, text="Select Location (PurpleVPN + VPN Gate):", bg="#faf8ff", fg="#6b7280", font=("Segoe UI", 9)).pack(anchor="w")
        self.server_var = tk.StringVar(value="Loading servers...")
        self.combo = ttk.Combobox(sel_frame, textvariable=self.server_var, state="readonly", font=("Segoe UI", 10))
        self.combo.pack(fill="x", pady=(6, 0))
        self.combo.bind("<<ComboboxSelected>>", self._on_select)

        # Connect button
        self.connect_btn = tk.Button(
            self.root,
            text="▶  CONNECT",
            command=self._toggle_connect,
            bg="#7c3aed",
            fg="#ffffff",
            activebackground="#6d28d9",
            activeforeground="#ffffff",
            font=("Segoe UI", 13, "bold"),
            relief="flat",
            width=18,
            height=3,
            cursor="hand2",
        )
        self.connect_btn.pack(pady=28)

        # Status & timer
        self.timer_label = tk.Label(self.root, text="00 : 00 : 00", bg="#ffffff", fg="#6b7280", font=("Segoe UI", 14))
        self.timer_label.pack()

        self.status_label = tk.Label(self.root, text="● Not connected", bg="#ffffff", fg="#e11d48", font=("Segoe UI", 11, "bold"))
        self.status_label.pack(pady=6)

        self.info_label = tk.Label(self.root, text="System Proxy Ready", bg="#ffffff", fg="#64748b", font=("Segoe UI", 9))
        self.info_label.pack()

        # Footer
        footer = tk.Frame(self.root, bg="#faf8ff", pady=14, padx=18)
        footer.pack(side="bottom", fill="x")
        tk.Label(footer, text="Developed by Adverty x", bg="#faf8ff", fg="#111827", font=("Segoe UI", 9, "bold")).pack()
        tk.Label(footer, text="Contact: 03275991628 • 03034581115", bg="#faf8ff", fg="#6b7280", font=("Segoe UI", 8)).pack()

    def _fetch_servers(self):
        def worker():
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
                    count = 0
                    for line in lines[2:]:
                        if line.startswith("*") or not line.strip():
                            continue
                        cols = line.split(",")
                        if len(cols) > 14 and cols[5]:
                            loaded.append({
                                "label": f"{cols[5]} (VPN Gate • {cols[3]} ms)",
                                "ovpn": cols[14],
                                "ip": cols[1],
                                "type": "vpngate",
                            })
                            count += 1
                            if count >= 40:
                                break
            except Exception:
                pass

            self.root.after(0, lambda: self._populate_servers(loaded))

        threading.Thread(target=worker, daemon=True).start()

    def _populate_servers(self, loaded):
        self.servers = loaded
        if not loaded:
            self.server_var.set("No servers found (check internet)")
            return
        self.combo["values"] = [s["label"] for s in loaded]
        self.combo.current(0)
        self.selected_server = loaded[0]

    def _on_select(self, _event):
        idx = self.combo.current()
        if 0 <= idx < len(self.servers):
            self.selected_server = self.servers[idx]

    def _toggle_connect(self):
        if self.connected:
            self._disconnect()
        else:
            self._connect()

    def _connect(self):
        if not self.selected_server:
            return
        if self.selected_server["type"] == "backend":
            try:
                with urllib.request.urlopen(f"{BACKEND_URL}/api/connect?id={self.selected_server['id']}", timeout=8) as r:
                    data = json.loads(r.read().decode("utf-8"))
                    srv = data["server"]
                    set_windows_proxy(True, f"{srv['host']}:{srv['port']}")
                    self.info_label.config(text=f"Windows Proxy: {srv['host']}:{srv['port']}")
            except Exception as exc:
                messagebox.showerror("PurpleVPN", f"Connection failed: {exc}")
                return
        else:
            out_dir = os.path.join(os.path.expanduser("~"), "Desktop", "PurpleVPN_Configs")
            os.makedirs(out_dir, exist_ok=True)
            import base64
            ovpn_path = os.path.join(out_dir, f"{self.selected_server['ip']}.ovpn")
            with open(ovpn_path, "wb") as f:
                f.write(base64.b64decode(self.selected_server["ovpn"]))
            self.info_label.config(text=f"Saved OpenVPN config: {ovpn_path}")

        self.connected = True
        self.start_time = time.time()
        self.connect_btn.config(text="■  DISCONNECT", bg="#16a34a", activebackground="#15803d")
        self.status_label.config(text=f"● Connected", fg="#16a34a")
        self._tick_timer()

    def _disconnect(self):
        try:
            set_windows_proxy(False)
        except Exception:
            pass
        self.connected = False
        self.timer_label.config(text="00 : 00 : 00")
        self.connect_btn.config(text="▶  CONNECT", bg="#7c3aed", activebackground="#6d28d9")
        self.status_label.config(text="● Not connected", fg="#e11d48")
        self.info_label.config(text="System Proxy Cleared")

    def _tick_timer(self):
        if not self.connected:
            return
        elapsed = int(time.time() - self.start_time)
        h, rem = divmod(elapsed, 3600)
        m, s = divmod(rem, 60)
        self.timer_label.config(text=f"{h:02d} : {m:02d} : {s:02d}")
        self.root.after(1000, self._tick_timer)

    def _on_close(self):
        self._disconnect()
        self.root.destroy()


if __name__ == "__main__":
    root = tk.Tk()
    PurpleVPNApp(root)
    root.mainloop()

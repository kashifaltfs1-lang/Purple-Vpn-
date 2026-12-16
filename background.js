let activeAuth = { username: "", password: "" };

if (chrome.webRequest && chrome.webRequest.onAuthRequired) {
  chrome.webRequest.onAuthRequired.addListener(
    details => {
      if (details.isProxy && activeAuth.username) {
        return {
          authCredentials: {
            username: activeAuth.username,
            password: activeAuth.password
          }
        };
      }
      return {};
    },
    { urls: ["<all_urls>"] },
    ["blocking"]
  );
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || !chrome.proxy || !chrome.proxy.settings) return;

  if (message.type === "CONNECT_PROXY") {
    chrome.action.setBadgeText({ text: "ON" });
    chrome.action.setBadgeBackgroundColor({ color: "#7c3aed" });

    activeAuth = {
      username: message.username || "",
      password: message.password || ""
    };

    if (message.endpoint) {
      const [host, portStr] = message.endpoint.split(":");
      const port = parseInt(portStr, 10) || 1080;
      const scheme = ["socks5", "http", "https"].includes(message.scheme) ? message.scheme : "socks5";

      if (host) {
        const config = {
          mode: "fixed_servers",
          rules: {
            singleProxy: {
              scheme,
              host: host.trim(),
              port
            },
            bypassList: Array.isArray(message.bypassList) ? message.bypassList : []
          }
        };
        chrome.proxy.settings.set({ value: config, scope: "regular" }, () => {
          sendResponse({ ok: true, mode: "fixed_servers" });
        });
        return true;
      }
    }
    sendResponse({ ok: true, mode: "preview" });
    return true;
  }

  if (message.type === "DISCONNECT_PROXY") {
    activeAuth = { username: "", password: "" };
    chrome.action.setBadgeText({ text: "" });
    chrome.proxy.settings.clear({ scope: "regular" }, () => {
      sendResponse({ ok: true, mode: "direct" });
    });
    return true;
  }
});

(() => {
  const topActions = document.querySelector(".top-actions");
  if (!topActions || document.getElementById("installAppBtn")) return;

  const button = document.createElement("button");
  button.id = "installAppBtn";
  button.type = "button";
  button.textContent = "Install App";
  button.setAttribute("aria-label", "Install SkyPulse Weather");
  button.style.cssText = "border:0;border-radius:12px;padding:10px 13px;background:#eaf2ff;color:#145bd8;font:700 12px 'DM Sans',sans-serif;cursor:pointer;white-space:nowrap";
  topActions.insertBefore(button, topActions.firstChild);

  let installPrompt = null;
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) button.hidden = true;

  window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();
    installPrompt = event;
    button.hidden = false;
  });

  button.addEventListener("click", async () => {
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice && choice.outcome === "accepted") button.hidden = true;
      installPrompt = null;
      return;
    }
    if (standalone) {
      button.hidden = true;
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    alert(isIOS
      ? 'To install SkyPulse Weather: tap Share, then choose "Add to Home Screen".'
      : 'To install SkyPulse Weather, open your browser menu and choose "Install app" or "Add to Home screen".');
  });

  window.addEventListener("appinstalled", () => {
    button.hidden = true;
    installPrompt = null;
  });

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(error => {
        console.error("SkyPulse service worker registration failed:", error);
      });
    });
  }
})();
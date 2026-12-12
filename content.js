// Vérifie si l’extension est activée
chrome.runtime.sendMessage({ key: "getState" }, (res) => {
    if (!res.enabled) {
        console.log("[Twitch Adblock] Désactivé");
        return;
    }

    console.log("[Twitch Adblock] Injection du script…");

    const s = document.createElement("script");
    s.src = chrome.runtime.getURL("twitch-videoad.js");
    s.type = "text/javascript";
    document.documentElement.appendChild(s);
});

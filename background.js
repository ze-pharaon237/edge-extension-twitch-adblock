chrome.runtime.onInstalled.addListener(() => {
    console.log("[Twitch-adblock][BG] onInstalled → enabled = true");
    chrome.storage.local.set({ enabled: true });
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    console.log("[Twitch-adblock][BG] Message reçu :", msg);
    if (msg.key === "getState") {
        chrome.storage.local.get("enabled", data => {
            console.log("[Twitch-adblock][BG] getState →", data);
            sendResponse({ enabled: data.enabled ?? true });
        });
        return true; // IMPORTANT pour MV3
    }

    if (msg.key === "setState") {
        chrome.storage.local.set({ enabled: msg.enabled }, () => {
            console.log("[Twitch-adblock][BG] setState →", msg.enabled);
            sendResponse({ ok: true });
        });
        return true; // IMPORTANT
    }
});

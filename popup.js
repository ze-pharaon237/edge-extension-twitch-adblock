const btn = document.getElementById("toggleBtn");
const stateText = document.getElementById("stateText");
const stateDot = document.getElementById("stateDot");
const errorEl = document.getElementById("error");

function setUI(enabled){
  errorEl.hidden = true;
  btn.disabled = false;
  btn.setAttribute("aria-pressed", String(Boolean(enabled)));
  btn.textContent = enabled ? "Désactiver" : "Activer";
  stateText.textContent = enabled ? "Activé" : "Désactivé";
  stateDot.style.background = enabled ? "var(--twitch)" : "var(--muted)";
}

function showError(){
  btn.disabled = false;
  btn.textContent = "Réessayer";
  stateText.textContent = "Erreur";
  stateDot.style.background = "transparent";
  errorEl.hidden = false;
}

function refresh(){
  console.log("[Twitch-adblock][POPUP] demande getState");
  btn.disabled = true;
  stateText.textContent = "Loading…";
  chrome.runtime.sendMessage({ key: "getState" }, (res) => {
    console.log("[Twitch-adblock][POPUP] getState →", res);
    if (!res || typeof res.enabled === "undefined") {
      showError();
      return;
    }
    setUI(Boolean(res.enabled));
  });
}

btn.addEventListener("click", () => {
  console.log("[Twitch-adblock][POPUP] toggle click");
  btn.disabled = true;
  chrome.runtime.sendMessage({ key: "getState" }, (res) => {
    const current = res && typeof res.enabled !== "undefined" ? res.enabled : false;
    const next = !current;
    chrome.runtime.sendMessage({ key: "setState", enabled: next }, (ack) => {
      console.log("[Twitch-adblock][POPUP] setState ack →", ack);
      if (!ack) { showError(); return; }
      setUI(next);
    });
  });
});

// init
refresh();

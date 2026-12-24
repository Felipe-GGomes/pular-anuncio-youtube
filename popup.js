const enabledEl = document.getElementById("enabled");
const speedEl = document.getElementById("speedUp");
const countEl = document.getElementById("count");

document.getElementById("ver").textContent = "v" + chrome.runtime.getManifest().version;

chrome.storage.sync.get({ enabled: true, speedUp: true }, (v) => {
  enabledEl.checked = v.enabled;
  speedEl.checked = v.speedUp;
});

function refreshCount() {
  chrome.storage.local.get({ skipped: 0 }, (v) => {
    countEl.textContent = v.skipped;
  });
}
refreshCount();
setInterval(refreshCount, 1000);

enabledEl.addEventListener("change", () => chrome.storage.sync.set({ enabled: enabledEl.checked }));
speedEl.addEventListener("change", () => chrome.storage.sync.set({ speedUp: speedEl.checked }));
document.getElementById("reset").addEventListener("click", () => {
  chrome.storage.local.set({ skipped: 0 }, refreshCount);
});

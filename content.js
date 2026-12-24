(() => {
  let enabled = true;
  let speedUpUnskippable = true;

  chrome.storage.sync.get({ enabled: true, speedUp: true }, (v) => {
    enabled = v.enabled;
    speedUpUnskippable = v.speedUp;
  });

  chrome.storage.onChanged.addListener((changes) => {
    if (changes.enabled) enabled = changes.enabled.newValue;
    if (changes.speedUp) speedUpUnskippable = changes.speedUp.newValue;
  });

  const SKIP_SELECTORS = [
    ".ytp-skip-ad-button",
    ".ytp-ad-skip-button",
    ".ytp-ad-skip-button-modern",
    ".ytp-ad-skip-button-container button",
    ".ytp-skip-ad button",
    "button[class*='skip-ad']",
    "button[id^='skip-button']"
  ];

  function countSkip() {
    chrome.storage.local.get({ skipped: 0 }, (v) => {
      chrome.storage.local.set({ skipped: v.skipped + 1 });
    });
  }

  function realClick(el) {
    ["pointerdown", "mousedown", "pointerup", "mouseup", "click"].forEach((type) => {
      el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, view: window }));
    });
    try { el.click(); } catch (e) {}
  }

  function isAd(player) {
    return (
      player.classList.contains("ad-showing") ||
      player.classList.contains("ad-interrupting") ||
      !!document.querySelector(".ytp-ad-player-overlay-layout, .ytp-ad-player-overlay, .video-ads .ytp-ad-module .ytp-ad-text")
    );
  }

  let inAd = false;
  let savedMuted = false;
  let savedRate = 1;
  let lastClick = 0;

  function tick() {
    if (!enabled) return;

    const player = document.querySelector("#movie_player") || document.querySelector(".html5-video-player");
    if (!player) return;

    const closeOverlay = document.querySelector(".ytp-ad-overlay-close-button");
    if (closeOverlay) realClick(closeOverlay);

    const video = player.querySelector("video") || document.querySelector("video");
    const adShowing = isAd(player);

    if (adShowing && video) {
      // 1) Botão de pular
      for (const sel of SKIP_SELECTORS) {
        const btn = document.querySelector(sel);
        if (btn && btn.getClientRects().length > 0) {
          if (Date.now() - lastClick > 400) {
            lastClick = Date.now();
            realClick(btn);
            countSkip();
          }
          return;
        }
      }

      // 2) Sem botão: muta e acelera
      if (speedUpUnskippable) {
        if (!inAd) {
          inAd = true;
          savedMuted = video.muted;
          savedRate = video.playbackRate || 1;
        }
        video.muted = true;
        video.playbackRate = 16;
        if (isFinite(video.duration) && video.duration > 0 && video.currentTime < video.duration - 0.3) {
          video.currentTime = video.duration - 0.2;
        }
      }
    } else if (inAd && video) {
      inAd = false;
      video.muted = savedMuted;
      video.playbackRate = savedRate;
      countSkip();
    }
  }

  setInterval(tick, 250);
})();

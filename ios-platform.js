(function () {
  const capacitor = window.Capacitor;
  if (!capacitor || capacitor.getPlatform?.() !== "ios") return;

  const admob = capacitor.Plugins?.AdMob;
  const AD_CONFIG = {
    banner: "__GOLDIE_IOS_BANNER_ID__",
    interstitial: "__GOLDIE_IOS_INTERSTITIAL_ID__",
    testing: "__GOLDIE_IOS_AD_TESTING__" === "true"
  };
  let interstitialReady = false;

  async function prepareInterstitial() {
    if (!admob) return;
    try {
      await admob.prepareInterstitial({ adId: AD_CONFIG.interstitial, isTesting: AD_CONFIG.testing });
      interstitialReady = true;
    } catch (error) {
      interstitialReady = false;
      console.warn("iOS interstitial preparation failed:", error);
    }
  }

  async function initializeAds() {
    if (!admob) return;
    try {
      await admob.initialize({ initializeForTesting: AD_CONFIG.testing });
      await admob.addListener("interstitialAdDismissed", () => {
        interstitialReady = false;
        window.GoldiePlatform?.notifyInterstitialClosed?.();
        prepareInterstitial();
      });
      await admob.addListener("interstitialAdFailedToShow", () => {
        interstitialReady = false;
        window.GoldiePlatform?.notifyInterstitialClosed?.();
        prepareInterstitial();
      });
      await admob.showBanner({
        adId: AD_CONFIG.banner,
        adSize: "BANNER",
        position: "BOTTOM_CENTER",
        margin: 0,
        isTesting: AD_CONFIG.testing
      });
      await prepareInterstitial();
      document.body.classList.add("native-banner-active");
    } catch (error) {
      console.warn("iOS AdMob initialization failed:", error);
    }
  }

  window.GoldieIOS = {
    loadProgress() {
      return localStorage.getItem("goldie_native_progress") || "";
    },
    saveProgress(json) {
      if (typeof json === "string" && json.length <= 100000) {
        localStorage.setItem("goldie_native_progress", json);
      }
    },
    async showInterstitial() {
      if (!admob || !interstitialReady) {
        window.GoldiePlatform?.notifyInterstitialClosed?.();
        prepareInterstitial();
        return;
      }
      try {
        await admob.showInterstitial();
      } catch (error) {
        console.warn("iOS interstitial failed:", error);
        window.GoldiePlatform?.notifyInterstitialClosed?.();
      }
    }
  };

  window.addEventListener("DOMContentLoaded", initializeAds, { once: true });
})();

package com.findinggoldie

import android.app.Activity
import android.webkit.WebView
import com.google.android.gms.ads.AdError
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.FullScreenContentCallback
import com.google.android.gms.ads.LoadAdError
import com.google.android.gms.ads.interstitial.InterstitialAd
import com.google.android.gms.ads.interstitial.InterstitialAdLoadCallback
import com.google.android.gms.ads.rewarded.RewardedAd
import com.google.android.gms.ads.rewarded.RewardedAdLoadCallback

class AdController(
    private val activity: Activity,
    private val onInterstitialClosed: () -> Unit
) {
    private var interstitial: InterstitialAd? = null
    private var rewarded: RewardedAd? = null

    fun loadInterstitial() {
        InterstitialAd.load(
            activity,
            BuildConfig.ADMOB_INTERSTITIAL_ID,
            AdRequest.Builder().build(),
            object : InterstitialAdLoadCallback() {
                override fun onAdLoaded(ad: InterstitialAd) { interstitial = ad }
                override fun onAdFailedToLoad(error: LoadAdError) { interstitial = null }
            }
        )
    }

    fun showInterstitial() {
        val ad = interstitial
        if (ad == null) {
            loadInterstitial()
            onInterstitialClosed()
            return
        }
        ad.fullScreenContentCallback = object : FullScreenContentCallback() {
            override fun onAdDismissedFullScreenContent() {
                interstitial = null
                loadInterstitial()
                onInterstitialClosed()
            }

            override fun onAdFailedToShowFullScreenContent(error: AdError) {
                interstitial = null
                loadInterstitial()
                onInterstitialClosed()
            }
        }
        ad.show(activity)
    }

    fun loadRewarded() {
        RewardedAd.load(
            activity,
            BuildConfig.ADMOB_REWARDED_ID,
            AdRequest.Builder().build(),
            object : RewardedAdLoadCallback() {
                override fun onAdLoaded(ad: RewardedAd) { rewarded = ad }
                override fun onAdFailedToLoad(error: LoadAdError) { rewarded = null }
            }
        )
    }

    fun showRewarded(webView: WebView) {
        val ad = rewarded ?: run {
            loadRewarded()
            webView.evaluateJavascript("window.GoldieRewardedAdResult?.(false)", null)
            return
        }
        var earned = false
        ad.fullScreenContentCallback = object : FullScreenContentCallback() {
            override fun onAdDismissedFullScreenContent() {
                rewarded = null
                loadRewarded()
                webView.evaluateJavascript("window.GoldieRewardedAdResult?.($earned)", null)
            }
        }
        ad.show(activity) { earned = true }
    }
}

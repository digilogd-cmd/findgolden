package com.findinggoldie

import android.annotation.SuppressLint
import android.graphics.Color
import android.os.Bundle
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.LinearLayout
import androidx.activity.ComponentActivity
import androidx.activity.OnBackPressedCallback
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import com.google.android.gms.ads.AdRequest
import com.google.android.gms.ads.AdSize
import com.google.android.gms.ads.AdView
import com.google.android.gms.ads.MobileAds

class MainActivity : ComponentActivity() {
    private lateinit var webView: WebView
    private lateinit var adController: AdController

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        adController = AdController(this) { notifyInterstitialClosed() }

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(Color.rgb(6, 8, 19))
        }
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            view.setPadding(0, bars.top, 0, bars.bottom)
            insets
        }

        webView = WebView(this).apply {
            layoutParams = LinearLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                0,
                1f
            )
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            settings.javaScriptCanOpenWindowsAutomatically = false
            settings.setSupportMultipleWindows(false)
            settings.mediaPlaybackRequiresUserGesture = false
            settings.cacheMode = WebSettings.LOAD_NO_CACHE
            setBackgroundColor(Color.TRANSPARENT)
            webChromeClient = WebChromeClient()
            addJavascriptInterface(GoldieBridge(), "GoldieAndroid")
        }

        val assetLoader = WebViewAssetLoader.Builder()
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()
        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(
                view: WebView,
                request: WebResourceRequest
            ) = assetLoader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(
                view: WebView,
                request: WebResourceRequest
            ): Boolean = request.url.host != "appassets.androidplatform.net"
        }

        bannerView = AdView(this).apply {
            setAdSize(AdSize.BANNER)
            adUnitId = BuildConfig.ADMOB_BANNER_ID
        }
        root.addView(webView)
        root.addView(bannerView)
        setContentView(root)

        MobileAds.initialize(this) {
            bannerView.loadAd(AdRequest.Builder().build())
            adController.loadInterstitial()
            adController.loadRewarded()
        }

        webView.loadUrl("https://appassets.androidplatform.net/assets/index.html")

        onBackPressedDispatcher.addCallback(this, object : OnBackPressedCallback(true) {
            override fun handleOnBackPressed() {
                webView.evaluateJavascript(
                    "window.GoldiePlatformBack ? window.GoldiePlatformBack() : false"
                ) { handled ->
                    if (handled != "true") finish()
                }
            }
        })
    }

    private lateinit var bannerView: AdView

    private fun notifyInterstitialClosed() {
        webView.evaluateJavascript("window.GoldiePlatform.notifyInterstitialClosed()", null)
    }

    inner class GoldieBridge {
        private val preferences = getSharedPreferences("goldie_progress", MODE_PRIVATE)

        @JavascriptInterface
        fun loadProgress(): String = preferences.getString("progress_json", "") ?: ""

        @JavascriptInterface
        fun saveProgress(json: String) {
            if (json.length <= 100_000) preferences.edit().putString("progress_json", json).apply()
        }

        @JavascriptInterface
        fun showInterstitial() = runOnUiThread {
            adController.showInterstitial()
        }

        @JavascriptInterface
        fun showRewardedAd() = runOnUiThread { adController.showRewarded(webView) }

    }

    override fun onResume() {
        super.onResume()
        if (::webView.isInitialized) webView.onResume()
    }

    override fun onPause() {
        if (::webView.isInitialized) webView.onPause()
        super.onPause()
    }

    override fun onDestroy() {
        if (::bannerView.isInitialized) bannerView.destroy()
        if (::webView.isInitialized) webView.destroy()
        super.onDestroy()
    }

}

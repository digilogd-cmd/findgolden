package com.example.findinggoldie.ui.main

import android.webkit.ConsoleMessage
import android.webkit.WebChromeClient
import android.webkit.WebResourceError
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.util.Log
import android.view.View
import android.view.ViewGroup
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.height
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation3.runtime.NavKey
import com.example.findinggoldie.data.DefaultDataRepository
import com.example.findinggoldie.theme.FindingGoldieTheme

@Composable
fun MainScreen(
  onItemClick: (NavKey) -> Unit,
  modifier: Modifier = Modifier,
  viewModel: MainScreenViewModel = viewModel { MainScreenViewModel(DefaultDataRepository()) },
) {
  Log.d("MainScreenWebView", "MainScreen Composable function called!")
  
  Column(
    modifier = Modifier.fillMaxSize()
  ) {
    AndroidView(
      factory = { context ->
        Log.d("MainScreenWebView", "WebView factory lambda starting!")
        WebView(context).apply {
          layoutParams = ViewGroup.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT
          )
          setLayerType(View.LAYER_TYPE_SOFTWARE, null)
          Log.d("MainScreenWebView", "WebView instance instantiated.")
          
          settings.javaScriptEnabled = true
          settings.domStorageEnabled = true
          settings.allowFileAccess = true
          settings.allowContentAccess = true
          
          settings.allowFileAccessFromFileURLs = true
          settings.allowUniversalAccessFromFileURLs = true
          
          webViewClient = object : WebViewClient() {
            override fun onPageStarted(view: WebView?, url: String?, favicon: android.graphics.Bitmap?) {
              Log.d("MainScreenWebView", "onPageStarted: $url")
            }
            
            override fun onPageFinished(view: WebView?, url: String?) {
              Log.d("MainScreenWebView", "onPageFinished: $url")
            }
            
            override fun onReceivedError(view: WebView?, errorCode: Int, description: String?, failingUrl: String?) {
              Log.e("WebViewError", "Legacy Error: $description ($errorCode) for URL: $failingUrl")
            }
            override fun onReceivedError(view: WebView?, request: WebResourceRequest?, error: WebResourceError?) {
              Log.e("WebViewError", "Modern Error: ${error?.description} (${error?.errorCode}) for URL: ${request?.url}")
            }
          }
          
          webChromeClient = object : WebChromeClient() {
            override fun onConsoleMessage(consoleMessage: ConsoleMessage?): Boolean {
              if (consoleMessage != null) {
                Log.d("WebViewConsole", "${consoleMessage.message()} -- line ${consoleMessage.lineNumber()} of ${consoleMessage.sourceId()}")
              }
              return true
            }
          }
          
          Log.d("MainScreenWebView", "Calling loadUrl(file:///android_asset/index.html)...")
          loadUrl("file:///android_asset/index.html")
        }
      },
      modifier = Modifier
        .weight(1f)
        .fillMaxWidth()
    )

    // AdMob Banner Area Placeholder
    Box(
      modifier = Modifier
        .fillMaxWidth()
        .height(50.dp)
        .background(Color(0xFF212529)),
      contentAlignment = Alignment.Center
    ) {
      Text(
        text = "⚡ Google AdMob Banner Ad Area ⚡",
        color = Color(0xFFF8F9FA),
        fontSize = 13.sp,
        fontFamily = androidx.compose.ui.text.font.FontFamily.SansSerif
      )
    }
  }
}

@Preview(showBackground = true)
@Composable
fun MainScreenPreview() {
  FindingGoldieTheme {
    Box(modifier = Modifier.fillMaxSize().background(Color.White))
  }
}

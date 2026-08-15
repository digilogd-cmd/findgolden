# Android 구조

- 웹 자산은 APK/AAB의 assets에 포함되어 오프라인으로 실행됩니다.
- `WebViewAssetLoader`의 HTTPS 가상 도메인을 사용하며 임의 파일 접근은 차단합니다.
- 진행 기록은 JavaScript `localStorage`와 Android `SharedPreferences`에 함께 저장합니다.
- 배너, 전면, 보상형 광고는 Android 네이티브 SDK에서 실행합니다.
- 광고 제거 상품 ID는 `remove_ads`이며 Play Billing에서 구매 복원과 acknowledge를 처리합니다.
- 현재 광고 ID는 Google 공식 테스트 ID이므로 개발 중 실제 광고 노출이 발생하지 않습니다.

웹 파일을 수정한 뒤 `build_android.ps1`을 실행해 Android assets 사본을 갱신해야 합니다.

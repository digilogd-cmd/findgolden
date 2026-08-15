# 골디 iOS GitHub 빌드

Windows에서 소스를 GitHub에 올리면 GitHub의 macOS 러너가 앱을 서명하고 TestFlight에 업로드한다.

## GitHub 저장소 Secrets

`Settings > Secrets and variables > Actions > New repository secret`에 아래 값을 등록한다.

- `APPSTORE_CERTIFICATES_FILE_BASE64`: Apple Distribution 인증서가 포함된 `.p12` 파일의 Base64 문자열
- `APPSTORE_CERTIFICATES_PASSWORD`: `.p12` 내보내기 암호
- `APPSTORE_ISSUER_ID`: App Store Connect API Issuer ID
- `APPSTORE_API_KEY_ID`: App Store Connect API Key ID
- `APPSTORE_API_PRIVATE_KEY`: 내려받은 `AuthKey_XXXXXXXXXX.p8` 파일의 전체 내용
- `IOS_ADMOB_APP_ID`: AdMob에서 만든 iOS 앱 ID
- `IOS_ADMOB_BANNER_ID`: AdMob에서 만든 iOS 배너 광고 단위 ID
- `IOS_ADMOB_INTERSTITIAL_ID`: AdMob에서 만든 iOS 전면 광고 단위 ID

세 AdMob 값을 모두 생략하면 Google 공식 테스트 광고로 안전하게 빌드된다. 실제 TestFlight·출시 빌드에서는 세 값을 모두 등록한다.

API 키는 App Store Connect의 `사용자 및 액세스 > 통합 > App Store Connect API`에서 App Manager 권한으로 만든다. `.p8` 파일은 생성 직후 한 번만 내려받을 수 있으므로 안전하게 보관한다.

Apple Distribution 인증서와 `.p12`가 이미 총알피하기 빌드에 쓰였다면 동일 인증서를 재사용할 수 있다. 프로비저닝 프로파일은 워크플로가 골디 Bundle ID(`com.digilogd.findinggoldie`)에 맞는 App Store 프로파일을 API로 내려받는다.

## 실행

GitHub 저장소의 `Actions > iOS TestFlight > Run workflow`에서 실행한다. 기본값은 IPA 생성 후 TestFlight 업로드까지 진행한다. 업로드를 끄면 서명된 IPA만 Actions artifact로 보관한다.

빌드 번호는 GitHub Actions 실행 번호를 사용하므로 매 실행마다 자동 증가한다.

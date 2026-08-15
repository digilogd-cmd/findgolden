# 앱인토스 이식 준비

게임 코어는 Android와 동일한 `index.html`, `styles.css`, `game.js`, `assets/`를 사용합니다.
광고·결제·저장만 `GoldiePlatform` 어댑터를 통해 플랫폼별로 교체합니다.

## 콘솔 정보가 준비된 뒤 실행할 작업

1. 앱인토스 콘솔에서 게임 앱을 생성합니다.
2. `npm install @apps-in-toss/web-framework@2.4.1` 후 `npx ait init`을 실행합니다.
3. `granite.config.example.ts`를 `granite.config.ts`로 복사하고 콘솔의 `appName`, 표시 이름, 아이콘 URL을 입력합니다.
4. 광고 ID와 인앱결제 상품을 콘솔에서 생성합니다. 개발 중에는 반드시 테스트 광고 ID를 사용합니다.
5. 샌드박스 앱에서 `intoss://{appName}`으로 실행하고 결제 복원, 광고 닫힘, 앱 백그라운드 복귀를 테스트합니다.
6. `ait build` 결과물을 콘솔에 업로드하고 게임 심의를 요청합니다.

SDK 2.x는 필수이며, 게임 내비게이션을 위해 `webViewProps.type`은 `game`으로 유지합니다.
브라우저의 `localStorage`는 기본 진행 저장에 사용할 수 있지만, 구매 권한과 환불 상태는 앱인토스 결제 조회 결과를 기준으로 복원해야 합니다.

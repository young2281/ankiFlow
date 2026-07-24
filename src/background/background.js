// ============================================================
// background.js  (service worker)
// 툴바 아이콘을 누르면 팝업 대신 '사이드 패널'을 열도록 설정한다.
//   - side_panel은 manifest에 등록돼 있고(popup/popup.html 재사용),
//     여기서 "아이콘 클릭 = 패널 열기" 동작만 켜준다.
//   - Chrome 114+ 필요.
// ============================================================

chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error("[background] setPanelBehavior 실패:", error));

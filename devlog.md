## 프로젝트 진행 개선할 점 
수행할 작은 단위로 나눠 수행하기, 어떤 부분부터 구현하고 수행할지 계획하기
ai 사용을 최소화하고 스스로 해보고 어느부분을 모르고 어려운지 파악하기
강의자료 책 자료 최대한 활용하기 
완벽주의 버리고 일단 만들고 나중에 개선하기

## devlog 작성 개선할 점 
좀 더 자세히 오류 원인 설명하기
err 메시지 넣기
디버깅, 수정, 질문 등 분리해서 작성하기 
작은 버그도 콘솔 등을 활용한 디버깅 과정 서술하기


## 디버깅1 
구조 설계
- 문제: 모듈화를 위해 얼마 전 배운 MVC 패턴(하나의 실행 환경에서 MVC 서로가 참조 가능)을 이용하려고 했는데 익스텐션에 적합하지 않음 
- 원인: 이 익스텐션은 실행되는 환경에 따라 분리되어 있어서 그에 따라 분리해야 함
- 해결: 타깃 웹페이지 DOM 접근하는 content 폴더와 DOM에 접근하지 않는 외부 통신 background 폴더, 익스텐션 자신의 ui 담당하는 popup 과 option 폴더, 실행 환경에 상관없이 동작하는 데이터를 가공하거나 chrome.storage에 저장·조회하는 lib 폴더
## 디버깅2
collect.js 의 웹 화면에서 긁어오기, warning toast message 호출, toast 재사용 가능하게 정리
- 문제: 로딩이 true 였던 경우에는 로딩이 끝난 후에 어떤 타입, 메시지가 뜰지도 정해야 할 것 같은데 다음이 뭔지를 로딩중에는 모름
- 원인: 성공했는지 실패했는지는 작업 끝난 후에 알수 있음 
- 해결: toast 객체를 리턴하는데 컨트롤러 객체를 리턴해서 그 객체.done({타입, 메시지})로 로딩 후 설정 
## 디버깅3
보낼 데이터 삭제 후 목록 재렌더링 -> 체크 표시로 보낼 데이터 확정
데이터 목록 수정에 따라 다시 렌더링할 필요가 없음 
escapeHTML 이란? 

    function getListHTML(cart) { 
      return `
        <ul class = "text-list">
          ${cart.map(getItemHTML).join("")}
        </ul>
      `;

      // durl 클래스 이름을 html 에 작성되어있던 text-list 로 해야 하는 건가? 
      // 근데 여기서 리스트에 해당하는 html 을 완전히 대체하는 건가? 
    }

    function getListHTML(cart) {
      return cart.map(getItemHTML).join("") 
      //각 item을 li 문자열로 → .join("") = 하나로 이어붙임.
    }
소스를 추가할 때마다 팝업 실시간 갱신 의도 collect.js 에서 render() 호출 
-> 문제 : 익스텐션이라 실시간 갱신이 안됨, 재렌더시 체크박스가 초기화됨 
-> 해결 : 체크박스 selected 를 item 의 데이터로 추가 
새로운 item 추가시 익스텐션이 닫힘 : 사용성 측면에서 항상 열려있어 갱신된 형태를 하려고 했는데... 그럼 toast 로 일단 사용성을 개선하고 나중에 side panel 등으로 개선하기 
-> 그냥 side panel 로 바꿈, 사용성과 실시간 개선을 위해서 

- 문제 : 여러 텍스트 가져오기가 도표 등의 형식 때문에 불편함 -> 고무줄 영역 선택
- google docs edge case : cmd c 토스트 안내 

## 디버깅4
- panel/panel.js:72 (anonymous function) Uncaught TypeError: Cannot read properties of null (reading 'addEventListener') : 
변수 이름 저장후 리로드 안함

## 디버깅5
- drag.js:19 Uncaught ReferenceError: onDragEnd is not defined
    at HTMLDocument.<anonymous> (drag.js:19:5) {} 안에 객체 주입 안함

- 드래그를 하고 mouseup 을 했을때 드래그가 그대로 남아있음, 그 상태에서 드래그 표시를 없애려고 다른 곳에 마우스 클릭했다 떼면 중복 작용됨
->window.getSelection().removeAllRanges();  // ② 캡처 후 선택 즉시 해제

## 개선할 점 
- 추가한 텍스트를 수정할 수 있으면 좋겠음 
- 카드 질문/답변 형식 만들기를 하고 난 다음에 토글을 다시 on 하면 드래그 활성화가 안됨

- collect mode 가 켜져있는 상태에서 다른 웹으로 이동하면 반드시 reload 해야 함
그래서 reload 하지 않은 채로 다른 페이지로 이동하면 작동이 완전히 멈춤, 작동 안한다고 생각할 것임
=> 다른 웹 사이트로 빠져나가는 시점에 collect mode 를 끈다 -> 근본적으로 relaod 를 해야 
문제가 해결되는 건데... 이것만으로 해결이 되려나? 다시 켤때 자동 relaod? 
아니면 페이지가 바뀔 때마다 자동 reload? 아니면 toast msg 로 relaod 하도록 유도? 
<= 너무 어려운 작동 방식 이려나? -> 아직 해결 안됨 

## 디버깅6
천장 ~ instruction 사이 거리, collect mode toggle 과 header 바닥 사이 거리를 같게 만들고 싶은데 h1 에 자동 margin 값때문에 천장 ~ instruction 거리만 큼 
css 에서 instruction 안에 margin : 0 추가

text 가 가로로 쭉 늘어남 최대 가로 길이만큼 유지되서 잘리면 ... 말줄임표 붙이기 


collect mode 가 off 가 되어있는 경우에도 클릭이 안먹음
-> collect mode 가 on 인 경우에만 drag 가 수행되도록
-> mock data 로 제대로된 테스트해보기


DevTools 콘솔에서 storage 심기 (제일 빠름, 파일 안 건드림) 
사이드 패널에서 우클릭 → 검사(Inspect) → Console 탭에 붙여넣기:

chrome.storage.local.set({
  cart: Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    text: "paste the text from any website... " + (i + 1),
    selected: i < 3          // 앞 3개만 체크
  }))
});
render()가 onChanged를 구독(75~80줄)하니 즉시 목록이 그려져요.
코드 수정 0, 껐다 켜는 것도 없음.
비우고 싶으면: chrome.storage.local.remove("cart") → empty 상태도 테스트 가능. 
-> error! Uncaught TypeError: Cannot read properties of undefined (reading 'local')
    at <anonymous>:1:16


Uncaught (in promise) TypeError: Error in invocation of storage.set(object items, optional function callback): No matching signature.
    at saveText (storage.js:51:32)
    at async HTMLUListElement.<anonymous> (panel.js:62:5)
-> 
await chrome.storage.local.set(cart);
await chrome.storage.local.set({cart});
                    { cart }는 { cart: cart }  키와 값 쌍 (key-value 형태여야 함)

## 디버깅7 
sprite icon 모양이 자꾸 엄청나게 커지는 문제...!

아이콘들을 모두 통합해서 한번에 관리할 수 있는 방법이 있지 않을까? 

View Issue:No label associated with a form field
A <label> isn't associated with a form field.
To fix this issue, nest the <input> in the <label> or provide a for attribute on the <label> that matches a form field id.
<label>Google Studio api key</label>
      <input type ="text" id= "input-api">
      <label>Language</label>
      <input type ="text" id= "input-language">


setting 버튼 클릭시 왼쪽에서 둥근 모서리 setting form 이 오른쪽에서 왼쪽으로 펼쳐지는 애니메이션 
.setting-form.open{
  오른쪽 끝에 붙어서 열려지게 
  그리드로 내부 요소 위치 구성해야 하는 건가? 

}

#input-api{
 작성한 것을 지우면 빨간색 표시
}
#input-language{
  펼쳐지는 토글
}

padding 이나 margin 묶어서 정리할 수 있는 걸 만들면 좋겠음

폰트도 두개 정도로 통합해서 관리할 수 있도록


Uncaught TypeError: Cannot read properties of undefined (reading 'onChanged')
    at panel.js:27:16
panel.html:92 Live reload enabled.
storage.js:20 Uncaught (in promise) TypeError: Cannot read properties of undefined (reading 'local')
    at getCollectMode (storage.js:20:72)
    at init (panel.js:17:22)
    at panel.js:13:1
collect.js:12 [collect.js] init
:5500/favicon.ico:1  Failed to load resource: the server responded with a status of 404 (Not Found)

익스텐션에서는 설정 창이 열리는데 왜 라이브 웹으로 열면 안 열리지? 

html setting form 추가 이후에 렌더링 시간이 너무 길어짐 -> 문제가 없는데 ... ? 근데 왜 재로딩 하고 익스텐션 패널이 안보이지? 

## 디버깅8
add 버튼이 안눌러짐 
add 누르고 drag 했느데 실시간 추가 안됨 
drag하고 done 버튼 안먹음
스토리지에 저장은 되는데 ui 에서 확인할 수가 없음


Error in event handler: ReferenceError: changes is not defined
    at <URL>
panel.html:1 Error in event handler: ReferenceError: changes is not defined
    at chrome-extension://jgipjjbmhehjbkmcjmdobooclendogdd/panel/panel.js:28:3
panel.html:1 Error in event handler: ReferenceError: changes is not defined
    at chrome-extension://jgipjjbmhehjbkmcjmdobooclendogdd/panel/panel.js:28:3
panel.html:1 Error in event handler: ReferenceError: changes is not defined
    at chrome-extension://jgipjjbmhehjbkmcjmdobooclendogdd/panel/panel.js:28:3
panel.html:1 Error in event handler: ReferenceError: changes is not defined
    at chrome-extension://jgipjjbmhehjbkmcjmdobooclendogdd/panel/panel.js:28:3
panel.html:1 Error in event handler: ReferenceError: changes is not defined
    at chrome-extension://jgipjjbmhehjbkmcjmdobooclendogdd/panel/panel.js:28:3
-> 해결 : 그냥 changes 를 지우고 그냥 render() 하도록 함
가설 : add 나 delete, edit 는 cart 데이터에 변화를 만들지 않음
changes 를 작성하면 웹페이지를 아예 리로드 해야 함


render 호출: 1
panel.js:18 [panel.js] default mode: true
panel.js:37 render 소요: 3.1181640625 ms <- 렌더링이 안보임

add 만 해도 colloct mode if off 라는 토스트 메시지가뜸
스크롤을 목록들 안에서만 해야 하는데 전체 패널에 스크롤이 먹음

1. toast 가 불필요할 때(edit 나 delete 했는데 toggle 이 꺼져있다는 토스트 ) 남발되는 문제가 있는데... 
특정 변화가 있거나 특정 상황에서만 토스트가 나오도록 분류/제어 하는 법? 

2. 스크롤이 목록 구역 안에서만 이루어지게 하고 싶은데 
패널 전체에 스크롤이 생기는 상황

3. 웹페이지를 연 상태에서 패널을 열면 collect.js 가 실행되지 않음, 리로드 해야 실행되는데 
애초에 panel.js 에서 collect.js 를 깨우거나 (둘이 데이터 교류 못하므로 불가능)
아니면 그냥 최초 시작에서 collect.js 가 일어나도록 할 수 없는지? 


## 디버깅9
https://wviewer.kyobobook.co.kr/pdfViewer/N2MwOTg0NWMxODljZDU4MDdlYzgwMjJkZmFmNjRmOTY3NDIwNmYwNDRiYTE0ZjZhYzU2MDMwYjFmNGEwZDcxNQ==?
해당 뷰어에서는 드래그해도 추가가 안 됨


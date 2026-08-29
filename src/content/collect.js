const tag = "[collect.js]";
let MIN_LENGTH = 5;
let collectMode = false; 
let addId = null;
let dragToast = null; 
let toggleToast = null;

async function init(){
  collectMode = await getCollectMode(); 
  addId = await getAddId();
  collectToast(collectMode);
  console.log(tag + " init");
}
init(); 

chrome.storage.onChanged.addListener(async () => {
  collectMode = await getCollectMode();
  addId = await getAddId();
  collectToast(collectMode);
  console.log(tag + " storage 에서 변화 감지");
});

initDrag({
  onDragStart(){
    if(collectMode && !dragToast) dragToast = toast.infoLoading("드래그중…");
  },  
  onDragEnd(){
    dragToast?.close(); 
    dragToast = null; 
  },
  onCapture(text) {
    console.log("[collect] capture 시도");
    if (!collectMode) return;
    if (text.length <= MIN_LENGTH) {
      toast.warning(`최소 ${MIN_LENGTH}자 이상 선택하세요.`);
      return;
    }
    window.getSelection().removeAllRanges();
    if (addId == null) saveToast(text);
    else addToast(addId, text); 
  },
});

async function collectToast(mode){ // toggle 이 true 일 때의 동작과 false 일 때의 동작을 다르게 -> 메서드를 쪼개야 함
  if(mode) {
    if(!toggleToast) toggleToast = toast.infoLoading("...드래그하세요");
  }
  // else {
  //   if(toggleToast){
  //     toggleToast.close(); 
  //     toggleToast = null;
  //   }
  //   toggleToast = toast.info("collect mode is off. ");
  //   // 새로 렌더링이 될 때마다 호출되는데 한번 딱 껐을 때만 toast 메시지 나오게 못하나?  
  //   toggleToast = null;
  // }
}

async function addToast(id, text) {
  const t = toast.successLoading("이어붙이는 중…");
  try {
    await addText(id, text);   
    t.done({ type: "success", message: "이어붙임 완료" });
  } catch (err) {
    t.done({ type: "error", message: "이어붙이기 실패" });
  }
}


async function saveToast(text) {
  const t = toast.successLoading("목록에 추가중…");
  try {
    await saveItem(buildItem(text));
    t.done({ type: "success", message: "목록에 추가 완료" });
  } catch (err) {
    console.error("[collect] save 실패:", err);
    t.done({ type: "error", message: "추가 실패" });
  }
}

function buildItem(text) {
    return {
        id: Date.now(),
        text,
        url: location.href,
        source: document.title,
        createdAt: new Date().toISOString(),
        checked : true, 
    }
}
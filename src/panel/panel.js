console.log("시작:", performance.now(), "ms");
const tag = "[panel.js]";
const listEl = document.getElementById("text-list");
const makeBtn = document.getElementById("make-btn");
const settingBtn = document.getElementById("setting-btn");
const collectToggle = document.getElementById("collect-toggle");
const expandedIds = new Set();
const settingForm = document.querySelector(".setting-form");
const optionsForm = document.querySelector(".option-form");
const apiKeyInput = document.getElementById("input-api");
const languageInput = document.getElementById("input-language");
const settingCloseBtn = document.getElementById("setting-form-close-btn");
const optionsCloseBtn = document.getElementById("options-form-close-btn");
const formBackdrop = document.getElementById("form-backdrop");
const generateBtn = document.getElementById("generate-btn");
const optionKeyInput= document.getElementById("key-input");
const optionDetailRadio= document.getElementById("detail-radio");
const optionCustomInput= document.getElementById("custum-input");

init(); 

async function init() {
  const mode =await  getCollectMode(); 
  console.log(tag+" default mode: "+mode); 
  collectToggle.checked = mode;
  render();
  console.log("[init] 제일 처음 렌더 끝:", performance.now(), "ms");
}

generateBtn.addEventListener("click", async () => {
  // const apiKey = await getApiKey();
  // if(!apiKey){
  //   apiKeyInput.classList.add("warn");
  //   return;
  // }
  const apiKey = optionKeyInput.value;
  const custom = optionCustomInput.value.trim();
  const detail = document.querySelector()?.value; // .value : 옵셔널 체이닝 : 앞의 대상이 비어있을 때 에러없이 완전히 값 가져오기
  const cart = await getCart();
  const texts = cart.filter(item => item.checked).map(item => item.text);

  console.log(texts);

  if(texts.length === 0) return;

  try{
    let cards = await generateCards({texts, detail, custom, apiKey});
    console.log(cards);
  }catch(err){
    console.error("[generateCards] 실패:", err);
    // toggleToast = toast.error("err generating cards");
  }
});

// generateCards(){

// }

collectToggle.addEventListener("change", async () => {
  await setCollectMode(collectToggle.checked);
  console.log(tag+" collect mode: "+collectToggle.checked); 
  if(!mode){
    if(toggleToast){
      toggleToast.close(); 
      toggleToast = null;
    }
    toggleToast = toast.info("collect mode is off. ");
    // 새로 렌더링이 될 때마다 호출되는데 한번 딱 껐을 때만 toast 메시지 나오게 못하나? 
    toggleToast = null;
  }  
});

chrome.storage.onChanged.addListener(() => {
  render();
});
// chrome.storage.onChanged.addListener((changes) => { if (changes.cart) render(); });

async function render() {
  console.count("render 호출");   // 누적 횟수
  console.time("render 소요");    // 시작 시각
  const [cart, addId, editId] = await Promise.all([getCart(), getAddId(), getEditId()]);
  listEl.innerHTML = cart.length ? [...cart].reverse().map(i => 
    getItemHTML(i, addId, editId, expandedIds)).join("") : getEmptyHTML();
  console.timeEnd("render 소요");
} 

listEl.addEventListener("click", async (event) => {
  const li = event.target.closest("li");
  if (!li) return;
  const id = Number(li.dataset.id);

  if (event.target.closest(".delete-btn")) {   
    await deleteItem(id);              
    return;
  }
  if (event.target.closest(".expand-btn")) {
    expandedIds.has(id) ? expandedIds.delete(id) : expandedIds.add(id);
    render();
    return;   
  }
  if(event.target.closest(".add-btn")) {
    await setAddId(id); // collect.js 에서 바뀐 addId 값에 따라 addToast, addText 호출
    return;
  }
  if(event.target.closest(".done-btn")){
    await setAddId(null);
    return;
  }

  if(event.target.closest(".edit-btn")){
    await setEditId(id);
    return;
  }
  if(event.target.closest(".save-btn")){
    const textarea = li.querySelector(".edit-input");
    await saveText(id, textarea.value);
    await setEditId(null);
    return;
  }
  if(event.target.closest(".cancel-btn")){
    await setEditId(null);
    return;
  }
});

listEl.addEventListener("change", async (event) => {
  if (event.target.type !== "checkbox") return; 
  const li = event.target.closest("li"); 
  if (!li) return;
  await setCheckbox(Number(li.dataset.id), event.target.checked);
});


makeBtn.addEventListener("click", async () => {
  formBackdrop.classList.add("open");
  optionsForm.classList.add("open"); 
  // const cart = await getCart();
  // const checked = cart.filter((item) => item.checked);
  // if (checked.length === 0) return; 
  // console.log(tag+" 전달된 데이터:", checked); 
});

settingBtn.addEventListener("click", async () => {
  apiKeyInput.value = await getApiKey();
  languageInput.value = await getLanguage();
  formBackdrop.classList.add("open");
  settingForm.classList.add("open"); 
  
});

apiKeyInput.addEventListener("change", () => setApiKey(apiKeyInput.value));
languageInput.addEventListener("change", ()=> setLanguage(languageInput.value));
settingCloseBtn.addEventListener("click", () => {
  formBackdrop.classList.remove("open");
  settingForm.classList.remove("open")});
optionsCloseBtn.addEventListener("click", () => {
  formBackdrop.classList.remove("open");
  optionsForm.classList.remove("open")}); 

// inputApi.addEventListener('input', () => {
//   if (inputApi.value.trim() !== '') {
//    inputApi.classList.remove('warn'); // 경고 스타일 끄기
//   }
// })


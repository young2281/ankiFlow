const DEFAULT_COLLECTMODE = false;

async function getLanguage(){
    const {language= "en"} = await chrome.storage.local.get("language");
    return language;
}
async function setLanguage(lang){
    await chrome.storage.local.set({language : lang});
}

async function getApiKey(){
  const { apiKey = "" } = await chrome.storage.local.get("apiKey");
  return apiKey;
}
async function setApiKey(key){
  await chrome.storage.local.set({ apiKey: key });
}

async function getCollectMode(){
    const { collectMode = DEFAULT_COLLECTMODE } = await chrome.storage.local.get("collectMode");
    return collectMode;
}
async function setCollectMode(mode){
    await chrome.storage.local.set({collectMode: mode}); 
}

async function getAddId(){ // addId 를 storage 에 저장(panel에서)해 두어야 content stript 에서 collect 할 때 추가할 목록 id (addId) 를 알고 붙여넣을 수 있음
    const { addId = null } = await chrome.storage.local.get("addId");
    return addId; 
}
async function setAddId(id){ // Add 버튼을 누른경우 새로운 id 를 저장, Add를 하다가 done 버튼을 누른경우 null 로 초기화 
    await chrome.storage.local.set({addId: id}); 
}

async function getEditId(){ 
    const { editId = null } = await chrome.storage.local.get("editId");
    return editId; 
}
async function setEditId(id){
    await chrome.storage.local.set({editId: id}); 
}

async function getCart(){
    const { cart = [] } = await chrome.storage.local.get("cart"); // cart 속성을 가지고 있는 객체에서 cart 속성을 뽑아라, 없을 경우는 빈 배열[] 사용
    return cart; 
}
// setCart 대신에 cart 요소 내부에 있는 text 수정, selected 수정 / 요소 추가 또는 삭제 조작 함수 필요
async function saveItem(item){
    const cart = await getCart(); 
    cart.push(item); 
    await chrome.storage.local.set({cart});
    // {cart : cart} 를 {cart} 로 줄임 
    //storage 안 cart 칸에 새로운 cart 를 넣어라
}
async function deleteItem(id){
    const cart = await getCart(); 
    const newCart = cart.filter(item => item.id !== id); 
    await chrome.storage.local.set({cart : newCart});
    // filter 는 cart 에 들어있는 객체를 하나씩 뽑아 item 으로 받음 
    //익명 함수, 안 줄이는 경우 function(item){ return item.id !== id; } boolean 리턴 
    //filter 는 각 원소를 돌아가면서 true false 체크하여 true 인 경우만 남김
}

async function saveText(id, newText){
    const cart = await getCart(); 
    const item = cart.find(i => i.id == id); // item 은 이미 cart 안에 있는 요소라서 업데이트 해줄 필요 없음
    if(item) item.text = newText; 
    await chrome.storage.local.set({cart});
}
/* 
    cart.map(i => i.id == id ? {...i, text : newText} : i); 
    await chrome.storage.local.set({cart : cart});
*/

async function addText(id, extraText){
    const cart = await getCart();
    const item = cart.find(i => i.id === id);   
    if (item) item.text = item.text + "\n" + extraText;  
    await chrome.storage.local.set({cart : cart});
}
/* 
    const cart = await getCart(); 
    cart.map(i => i.id == id ? {...i, text : i.text + "\n"+ extraText} : i); 
    await chrome.storage.local.set({cart : cart});
*/

async function setCheckbox(id, checked){
    const cart = await getCart(); 
    const newCart = cart.map(i => i.id === id ? {...i, checked} : i); 
    await chrome.storage.local.set({cart : newCart});
}

async function clearCart() {
  await chrome.storage.local.set({ cart: [] });
}
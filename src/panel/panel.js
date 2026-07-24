const tag = "[panel.js]";
const listEl = document.getElementById("text-list");
const sendBtn = document.getElementById("send-btn");
const collectToggle = document.getElementById("collect-toggle");
const expandedIds = new Set();

init(); 


async function init() {
  const mode =await  getCollectMode(); 
  console.log(tag+" default mode: "+mode); 
  collectToggle.checked = mode;
}

collectToggle.addEventListener("change", async () => {
  await setCollectMode(collectToggle.checked);
  console.log(tag+" collect mode: "+collectToggle.checked); 
});

chrome.storage.onChanged.addListener(() => {
  render();
});

async function render() {
  const [cart, addId, editId] = await Promise.all([getCart(), getAddId(), getEditId()]);
  listEl.innerHTML = cart.length ? [...cart].reverse().map(i => 
    getItemHTML(i, addId, editId, expandedIds)).join("") : getEmptyHTML();
} 
render();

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
    // li.classList.toggle("expanded");     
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


// sendBtn.addEventListener("click", async () => {
//   const cart = await getCart();
//   const selected = cart.filter((item) => item.selected);
//   if (selected.length === 0) {
//     showStatus("선택된 텍스트가 없습니다.");
//     return;
//   }

//   // TODO: sendToAI(selected);
//   await clearCart();        
// });




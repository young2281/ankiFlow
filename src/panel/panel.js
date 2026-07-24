const tag = "[panel.js]";
const listEl = document.getElementById("text-list");
const sendBtn = document.getElementById("send-btn");
const collectToggle = document.getElementById("collect-toggle");

init(); 

// 목록 한 개(질문 만들 소스)를 <li> 문자열로 변환.
function getItemHTML(item, addId) {
  // data-id="${item.id}" → 나중에 "어느 카드"인지 역추적용. <- 역추적이 굳이 왜 필요?
  const text = escapeHTML(item.text);
  // span : 줄 안의 한 조각 (unit)
  // p : paragraph 문단
  const isAdding = item.id === addId;
  return `
    <li data-id="${item.id}">
      <div class="row">
        <button class = "expand-btn">
          <svg> <use href = "../icons/sprite.svg#icon-expand"></use> </svg>
        </button> 
        <span class="text">${text}</span> 
        <input type="checkbox" ${item.checked ? "checked" : ""}>
      </div>

      <div class="detail">
        <button class = "expand-btn">
          <svg> <use href = "../icons/sprite.svg#icon-expand"></use> </svg>
        </button> 
        <div class="actions">
          <button class="add-btn">
            <svg> <use href = "../icons/sprite.svg#icon-add"></use> </svg>
            Add
          </button>

          <button class="edit-btn">
            <svg> <use href = "../icons/sprite.svg#icon-edit"></use> </svg>
            Edit
          </button>
        
          <button class="delete-btn">
            <svg> <use href = "../icons/sprite.svg#icon-delete"></use> </svg>
            Delete
          </button>
        </div>
        <p class="full-text">${text}</p>
      </div> 


    
    </li>`;
}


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

function escapeHTML(str) { // item text 를 가져올 때 필요한 함수 
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function getEmptyHTML() { 
  return `<span class="empty"> Text storage is empty. </span>`;
}

async function render() {
  const [cart, addId] = await Promise.all([getCart(), getAddId()]);
  listEl.innerHTML = cart.length ? [...cart].reverse().map(i => 
    getItemHTML(i, addId)).join("") : getEmptyHTML();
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
    li.classList.toggle("expanded");     
  }
  if(event.target.closest(".add-btn")) { 
    await setAddId(id); // collect.js 에서 바뀐 addId 값에 따라 addToast, addText 호출
    return;
  }
  if(event.target.closest(".done-btn")){
    await setAddId(null);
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




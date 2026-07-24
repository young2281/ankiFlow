function escapeHTML(str) {
  const div = document.createElement("div");
  div.textContent = str;  
  return div.innerHTML;  
}

function getEmptyHTML() {
  return `<span class="empty"> Text storage is empty. </span>`;
}

function getMode(item, addId, editId) {
  if (item.id === addId)  return "adding";   
  if (item.id === editId) return "editing";  
  return "normal";                           
}

function getDetailHeader(mode) {
  // [adding] "Drag text to add" 안내 + Done 버튼 (Add/Edit/Delete는 안 보임)
  if (mode === "adding") {
    return `
      <div class="add-row">
        <label class="add-label">Drag text to add</label>
        <button class="done-btn">Done</button>
      </div>`;
  }

  // [editing] Save + Cancel 버튼 (Add/Edit/Delete는 안 보임)
  if (mode === "editing") {
    return `
      <div class="edit-row">
        <button class="save-btn">Save</button>
        <button class="cancel-btn">Cancel</button>
      </div>`;
  }

  // [normal] 접기(^) 버튼 + Add / Edit / Delete
  return `
    <button class="expand-btn">
      <svg><use href="../icons/sprite.svg#icon-expand"></use></svg>
    </button>
    <div class="actions">
      <button class="add-btn">
        <svg><use href="../icons/sprite.svg#icon-add"></use></svg>
        Add
      </button>
      <button class="edit-btn">
        <svg><use href="../icons/sprite.svg#icon-edit"></use></svg>
        Edit
      </button>
      <button class="delete-btn">
        <svg><use href="../icons/sprite.svg#icon-delete"></use></svg>
        Delete
      </button>
    </div>`;
}

function getDetailBody(item, mode) {
  const text = escapeHTML(item.text);
  if (mode === "editing") {
    return `<textarea id = "edit-input" class = "edit-input">${text}</textarea>`;
  }
  return `<p class="full-text">${text}</p>`;
}

function getItemHTML(item, addId, editId, expandedIds) {
  const text = escapeHTML(item.text);
  const mode = getMode(item, addId, editId);
  const isOpen = expandedIds.has(item.id) || mode !== "normal";

  return `
    <li data-id="${item.id}" class="${isOpen ? "expanded" : ""}">
      <div class="row">
        <button class="expand-btn">
          <svg><use href="../icons/sprite.svg#icon-expand"></use></svg>
        </button>
        <span class="text">${text}</span>
        <input type="checkbox" ${item.checked ? "checked" : ""}>
      </div>

      <div class="detail">
        ${getDetailHeader(mode)}
        ${getDetailBody(item, mode)}
      </div>
    </li>`;
}

// chrome.storage.local 저장/불러오기 래퍼
// 남의 페이지에 주입되는 content script라 export 없이 전역 함수로 둔다.

async function getCart() {
  const { cart = [] } = await chrome.storage.local.get("cart");
  return cart;
}

async function saveToCart(item) {
  const cart = await getCart();
  cart.push(item);
  await chrome.storage.local.set({ cart });
  return cart;
}

async function removeFromCart(id) {
  const cart = await getCart();
  const next = cart.filter((item) => item.id !== id);
  await chrome.storage.local.set({ cart: next });
  return next;
}

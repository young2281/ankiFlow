const MIN_LENGTH = 5;

document.addEventListener("mouseup", async function () {
  const text = window.getSelection().toString().trim();

  if (!text) return; 

  if (text.length <= MIN_LENGTH) {
    toast.warning(`Please select at least ${MIN_LENGTH} characters.`);
    return;
  }

  const item = buildItem(text);
  await saveToCart(item);
});

function buildItem(text) {
    return {
        id: Date.now(),
        text,
        url: location.href,
        title: document.title,
        createdAt: new Date().toISOString(),
    }
}
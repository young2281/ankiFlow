/**
 * @param {Object} opts
 * @param {"success"|"error"|"info"|"warning"} [opts.type]
 * @param {string} [opts.message]
 * @param {boolean} [opts.loading]
 */

const toast = {
  success: (message) => showToast({ type: "success", message }),
  error:   (message) => showToast({ type: "error", message }),
  info:    (message) => showToast({ type: "info", message }),
  warning: (message) => showToast({ type: "warning", message }),
  successLoading: (message) => showToast({ type: "success", message, loading: true }),
  errorLoading: (message) => showToast({ type: "error", message, loading: true }),
  infoLoading: (message) => showToast({ type: "info", message, loading: true }),
  warningLoading: (message) => showToast({ type: "warning", message, loading: true }),
};


function showToast({ type = "info", message = "", loading = false }) {
  const el = document.createElement("div");
  el.className =
    `ankiflow-toast ankiflow-toast--${type}` +
    (loading ? " ankiflow-toast--loading" : "");
    
  el.innerHTML = `
    <div class="ankiflow-toast__icon"></div>
    <div class="ankiflow-toast__msg">${message}</div>
    <button class="ankiflow-toast__close">✕</button>
    <div class="ankiflow-toast__loadbar"></div>`;
  document.body.appendChild(el);

  const close = () => el.remove();
  el.querySelector(".ankiflow-toast__close").addEventListener("click", close);

  if (!loading) setTimeout(close, 3000);

  return {
    done({ type = "info", message = "" }) { // 메서드 축약, 구조분해
      el.className = `ankiflow-toast ankiflow-toast--${type}`;
      el.querySelector(".ankiflow-toast__msg").textContent = message;
      setTimeout(close, 3000);
    },
    close,
  };
}

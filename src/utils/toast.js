// src/utils/toast.js
const ensureContainer = () => {
  let el = document.getElementById("app-toast-container");
  if (!el) {
    el = document.createElement("div");
    el.id = "app-toast-container";
    document.body.appendChild(el);
  }
  return el;
};

const show = (message, type = "success", ttl = 3000) => {
  const container = ensureContainer();
  const toast = document.createElement("div");
  toast.className = `app-toast app-toast--${type}`;
  toast.setAttribute("role", "status");
  toast.innerText = String(message || "");
  container.appendChild(toast);

  // force reflow for animation
  void toast.offsetWidth;
  toast.classList.add("is-in");

  const hide = () => {
    toast.classList.remove("is-in");
    toast.classList.add("is-out");
    setTimeout(() => toast.remove(), 250);
  };

  const t = setTimeout(hide, ttl);
  toast.addEventListener("click", () => {
    clearTimeout(t);
    hide();
  });
};

export const toast = {
  success: (msg, ttl) => show(msg, "success", ttl),
  error: (msg, ttl) => show(msg, "error", ttl),
  info: (msg, ttl) => show(msg, "info", ttl),
};

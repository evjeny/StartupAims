const STORAGE_KEY = "startupAims.aims";

const $ = (id) => document.getElementById(id);
const list = $("aims");
const empty = $("empty");
const dialog = $("settings");
const input = $("aims-input");

function load() {
  try {
    const aims = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(aims) ? aims : [];
  } catch {
    return [];
  }
}

function save(aims) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(aims));
}

function render() {
  const aims = load();
  list.replaceChildren(
    ...aims.map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    })
  );
  empty.hidden = aims.length > 0;
}

function quarterLabel(date = new Date()) {
  return `Q${Math.floor(date.getMonth() / 3) + 1} ${date.getFullYear()}`;
}

$("settings-btn").addEventListener("click", () => {
  input.value = load().join("\n");
  dialog.showModal();
  input.focus();
});

dialog.addEventListener("close", () => {
  if (dialog.returnValue !== "save") return;
  save(input.value.split("\n").map((s) => s.trim()).filter(Boolean));
  render();
});

// Ctrl/Cmd+Enter saves from the textarea.
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    dialog.close("save");
  }
});

// Keep other open tabs in sync.
window.addEventListener("storage", (e) => {
  if (e.key === STORAGE_KEY) render();
});

$("quarter").textContent = `Aims · ${quarterLabel()}`;
render();

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}

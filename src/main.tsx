import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./fonts.css";
import "./index.css";

// Japanese font faces: a separate stylesheet, so its ~250 @font-face rules don't
// block the first paint. Text shows in the system Japanese font until it loads.
void import("./fonts-jp.css");

// After a deploy, an open tab can ask for code chunks that no longer exist.
// Reload once to pick up the new version instead of showing a broken page.
window.addEventListener("vite:preloadError", (event) => {
  const KEY = "tk.reloaded-for-update";
  try {
    // Reloading again within a few seconds means the chunk is really missing: stop.
    if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) < 10_000) return;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return;
  }
  event.preventDefault();
  window.location.reload();
});

createRoot(document.getElementById("root")!).render(<App />);

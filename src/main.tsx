import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./fonts.css";
import "./index.css";

// Noto Sans JP, sliced by unicode-range, so the browser downloads only the
// slices a page's characters need. A separate stylesheet keeps its ~370
// @font-face rules from blocking the first paint; as before (font-display:
// swap), Japanese text shows in the system font until Noto arrives.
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

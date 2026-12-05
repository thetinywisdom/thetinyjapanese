import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./fonts.css";
import "./index.css";

// Japanese font faces: a separate stylesheet, so its ~250 @font-face rules don't
// block the first paint. Text shows in the system Japanese font until it loads.
void import("./fonts-jp.css");

createRoot(document.getElementById("root")!).render(<App />);

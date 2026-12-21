import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@fontsource-variable/gabarito";
import "@fontsource-variable/manrope";
import "./index.css";
import App from "./App.tsx";

const root = document.getElementById("root")!;
const app = <StrictMode><App /></StrictMode>;
// Prerender edilmiş sayfada hazır HTML'i koru, geliştirmede sıfırdan kur
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

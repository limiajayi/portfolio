import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// @ts-expect-error CSS imports are handled by the bundler.
import "@fontsource/jetbrains-mono/400.css";
// @ts-expect-error CSS imports are handled by the bundler.
import "@fontsource/jetbrains-mono/700.css";
// @ts-expect-error CSS modules are loaded by the bundler; their types may not be configured.
import "./styles/tokens.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <App />
    </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@/app/App";
import { AppProviders } from "@/app/providers";
import { registerServiceWorker } from "@/app/pwa";
import "./index.css";

const container = document.getElementById("root");

if (!container) {
    throw new Error("Не найден корневой элемент #root");
}

createRoot(container).render(
    <StrictMode>
        <AppProviders>
            <App />
        </AppProviders>
    </StrictMode>,
);

registerServiceWorker();

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./styles/index.css";

async function start() {
  // Demo pública sin backend: la API se simula en el navegador (no entra en el build normal)
  if (import.meta.env.VITE_DEMO === "true") {
    const { installDemoApi } = await import("./demo/installDemoApi");
    installDemoApi();
  }
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

void start();

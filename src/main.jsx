import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/globals.css";
import App from "./App.jsx";
import { OSProvider } from "./context/OSContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <OSProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </OSProvider>
  </StrictMode>
);

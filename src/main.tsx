import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { inject } from "@vercel/analytics";
import "./index.css";
import App from "./App";

// Vercel injects the insights script only on the real domain. Calling it on
// localhost or a preview host would request a file that does not exist there.
if (
  typeof window !== "undefined" &&
  (window.location.hostname === "www.mheax.com" || window.location.hostname === "mheax.com")
) {
  inject();
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

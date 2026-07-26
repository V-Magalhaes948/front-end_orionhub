import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { AuthProvider } from "@/contexts/AuthContext";
import App from "./App.jsx";
import "./index.css";

if (!localStorage.getItem("theme")) {
  localStorage.setItem("theme", "dark");
}
document.documentElement.classList.toggle(
  "dark",
  localStorage.getItem("theme") === "dark",
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { createContext } from "react";
import "./index.css";
import App from "./App.jsx";

export const ThemeContext = createContext();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ThemeContext.Provider value={true}>
        <App />
      </ThemeContext.Provider>
    </BrowserRouter>
  </StrictMode>
);

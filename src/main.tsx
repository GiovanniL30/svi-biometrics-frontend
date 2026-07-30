import "@glinui/tokens/theme.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./css/overrides.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

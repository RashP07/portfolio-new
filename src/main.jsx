import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
// Split into its own chunk and loaded after the page, so it never delays paint.
// Production only, so local dev doesn't pollute the numbers.
if (import.meta.env.PROD) {
  const loadAnalytics = () => import("./analytics.js");
  if (document.readyState === "complete") loadAnalytics();
  else window.addEventListener("load", loadAnalytics, { once: true });
}

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

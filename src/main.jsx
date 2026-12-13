// src/main.jsx

import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";

import "./index.css";
import "./styles/blog-mobile.css";
import "./styles/public-system.css";
import "./styles/public-actions.css";
import "./styles/premium-refinement.css";
import "./styles/growth-conversion.css";
import "./styles/home-experience.css";
import "./styles/service-pages.css";
import "./styles/case-studies.css";
import "./styles/blog-editorial.css";
// Loaded last: the site-wide type scale (font, sizes, weights, measures).
import "./styles/typography.css";
// Cosmetic savings for low-power devices (html[data-low-power]); after the rest.
import "./styles/performance.css";

import { AuthProvider } from "@/context/AuthContext.jsx";
import { installApiReliability } from "./lib/apiReliability.js";
import { isLowPowerDevice } from "./lib/lowPower.js";

installApiReliability();

if (isLowPowerDevice()) document.documentElement.setAttribute("data-low-power", "");

createRoot(
  document.getElementById("root"),
).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);

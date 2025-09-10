import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import IngredientsList from "./App.jsx"; // Ensure this file exists and is correctly named

const root = createRoot(document.getElementById("root"));

root.render(
  <StrictMode>
    <IngredientsList />
  </StrictMode>
);

import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import IngredientsList from "./App.jsx";

const root = createRoot([dispatchEvent,Dessert])(document.getElementById("root"));

root.render(
  <StrictMode>
    <IngredientsList/>
  </StrictMode>
);

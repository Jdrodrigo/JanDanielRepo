import React from "react";
import "./App.css";

function IngredientsList(props) {
  return React.createElement(
    <h1>Indredients</h1>
        "ul",
    { className: "ingredients" },
    props.items.map((ingredient, i) =>
      React.createElement("li", { key: i }, ingredient)
    )
  );
}
export default IngredientsList;


import React from "react";
import "./App.css";

function IngredientsList(props) {

  return React.createElement(
    "div",
    "ul",
    { className: "ingredients" },
    props.items.map((ingredient, i) =>
      React.createElement("li", { key: i }, ingredient)
    )
  );
}
export default IngredientsList;


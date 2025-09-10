import React from "react";
import "./App.css";

function IngredientsList(props) {
  return React.createElement(
    <h></h>
    "ul",
    { className: "ingredients" },
    props.items.map((ingredient, i) =>
      React.createElement("li", { key: i }, ingredient)
    )
  );
}
export default IngredientsList;


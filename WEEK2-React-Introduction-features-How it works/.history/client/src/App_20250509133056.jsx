import React from "react";
import "./App.css";

function IngredientsList(props) {
  return (
    <>
      <ul className="ingredients">
        {props.items.map((ingredient, i) => (
          <li key={i}>{ingredient}</li>
        ))}
      </ul>
    </>
  );
}

export default IngredientsList;

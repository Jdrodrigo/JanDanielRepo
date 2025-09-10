//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
import React from "react";
import "./App.css";

function IngredientsList() {
  return (
    <>
      <div>
   
        <h1>Ingredients</h1>
        <p>Ingredients list</p>
        <ul className="ingredients">
          <li>1 cup unsalted butter</li>
          <li>1 cup crunchy peanut butter</li>
          <li>1 cup brown sugar</li>
          <li>1 cup white sugar</li>
          <li>2 eggs</li>
          <li>2.5 cups all purpose flour</li>
          <li>1 teaspoon baking powder</li>
          <li>0.5 teaspoon salt</li>
        </ul>
  
      </div>
    </>
  );
}


export default IngredientsList;

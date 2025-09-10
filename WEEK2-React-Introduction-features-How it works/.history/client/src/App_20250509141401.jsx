import React from "react";
import "./App.css";

const HeroSection = () => {
  const name = 'John Smith';
const element = <h1>Hello, {name}</h1>;
  return(
  <div>
    {element}
    </div>;
  )
}

  

export default HeroSection;

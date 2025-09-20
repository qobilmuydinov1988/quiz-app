import React from "react";
import { useParams } from 
"react-router-dom";
import { NavLink } from "react-router-dom";
function Result({ result }) {
  const {title} = useParams()
  console.log(result);
  return (
    <div className="result-container">
      <div className="result-text">
        <h2>Quiz completed</h2>
        <h2>Your Score:</h2>
      </div>
      <div className="result-score">
        <div className="result-box">
          <div className="icon">
          <figure><img src={`/assets/icon-${title.toLowerCase()}.svg`}/></figure>
            <span>{title}</span>
           </div>
         <h1>{result}</h1>
         <p>Out of 10</p>
          </div>
        <NavLink to="/">Start Again</NavLink>
      </div>
    </div>
  );
}

export default Result;

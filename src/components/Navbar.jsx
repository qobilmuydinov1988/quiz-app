import React, { useEffect } from "react";
import sun from "../../public/assets/icon-sun-dark.svg";
import lightsun from "../../public/assets/icon-sun-light.svg";
import moon from "../../public/assets/icon-moon-dark.svg";
import lightmoon from "../../public/assets/icon-moon-light.svg";
import { useState } from "react";
import { useParams, NavLink } from "react-router-dom";

import useFetch from "../hooks/useFetch";

function Navbar() {
  const { data } = useFetch(" ");
  console.log(data);
  const [mode, setMode] = useState("light");
  const [moonMode, setMoon] = useState(moon);
  const [sunMode, setSun] = useState(sun);
  const { title } = useParams();

  const changeMode = () => {
    let newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    let newMonnMode = moonMode === moon ? lightmoon : moon;
    setMoon(newMonnMode);
    let newSunMode = sunMode === sun ? lightsun : sun;
    setSun(newSunMode);
  };
  useEffect(() => {
    document.body.classList = "";
    document.body.classList.add(mode);
    document.querySelector(".mode .moon").src = moonMode;
    document.querySelector(".mode .sun").src = sunMode;
  }, [mode, moonMode, sunMode]);

  return (
    <div className="navbar-container">
      <div className="quiz-logo">
        {title && (
          <NavLink to="/">
            <img
              src={`/assets/icon-${title.toLowerCase()}.svg`}
              alt=""
              style={{ backgroundColor: "#FFF1E9" }}
            />
          </NavLink>
        )}
        <span style={{ fontWeight: "bold", margin: "15px" }}>{title}</span>
      </div>
      <div className="mode">
        <span>
          <img src={sun} alt={sun} className="sun" />
        </span>
        <span>
          <label>
            <input type="checkbox" onClick={changeMode} />
            <div className="toggle"></div>
          </label>
        </span>
        <span>
          <img src={moon} alt="" className="moon" />
        </span>
      </div>
    </div>
  );
}

export default Navbar;

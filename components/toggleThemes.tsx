import { ref } from 'process';
import React, { useState, useRef, useEffect } from 'react';
import { forwardRef } from "react";

const ToggleThemes: React.FC = forwardRef(({className},ref) => {
  const [theme, setTheme] = useState("light");
  const [position, setPosition] = useState({ x: 700, y: 50 });
  const offset = useRef({ x: 0, y: 0 });
  
  const handleMouseDown = (e) => {
    const rect = ref.current.getBoundingClientRect();
    console.log(e.clientX, e.clientY, "x,y")
    offset.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  // useEffect(()=>{
  //     document.addEventListener("mousemove", (e)=>{
  //       console.log(e.clientX, e.clientY, "x and y")
  //     });
  // });

  const handleMouseMove = (e) => {
    const x = e.clientX - offset.current.x;
    const y = e.clientY - offset.current.y;
    setPosition({
      x: offset.current.x + x,
      y: offset.current.y + y - 64,
    });
  };

  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
  };

  return (
    <fieldset ref={ref} className={`switcher ${className}`} onMouseDown={handleMouseDown}
      style={{
        left: position.x,
        top: position.y,
        position: "absolute",
        cursor: "grab",
        userSelect: "none",
      }}>
      <legend className="switcher__legend">Choose theme</legend>

      {/* LIGHT */}
      <label className="switcher__option">
        <input
          className="switcher__input"
          type="radio"
          name="theme"
          value="light"
          data-option="1"
          checked={theme === "light"}
          onChange={() => setTheme("light")}
        />
       <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="12" cy="12" r="5" fill="blue"/>
  <g stroke="blue" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="1" x2="12" y2="5" />
    <line x1="12" y1="19" x2="12" y2="23" />

    <line x1="1" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="23" y2="12" />

    <line x1="4.2" y1="4.2" x2="6.8" y2="6.8" />
    <line x1="17.2" y1="17.2" x2="19.8" y2="19.8" />

    <line x1="17.2" y1="6.8" x2="19.8" y2="4.2" />
    <line x1="4.2" y1="19.8" x2="6.8" y2="17.2" />
  </g>
</svg>

      </label>

      {/* RED */}
      <label className="switcher__option">
        <input
          className="switcher__input"
          type="radio"
          name="theme"
          value="red"
          data-option="2"
          checked={theme === "red"}
          onChange={() => setTheme("red")}
        />
        <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="12" cy="12" r="5" fill="red"/>
  <g stroke="red" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="1" x2="12" y2="5" />
    <line x1="12" y1="19" x2="12" y2="23" />

    <line x1="1" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="23" y2="12" />

    <line x1="4.2" y1="4.2" x2="6.8" y2="6.8" />
    <line x1="17.2" y1="17.2" x2="19.8" y2="19.8" />

    <line x1="17.2" y1="6.8" x2="19.8" y2="4.2" />
    <line x1="4.2" y1="19.8" x2="6.8" y2="17.2" />
  </g>
</svg>

      </label>

      {/* BLUE */}
      <label className="switcher__option">
        <input
          className="switcher__input"
          type="radio"
          name="theme"
          value="green"
          data-option="3"
          checked={theme === "green"}
          onChange={() => setTheme("green")}
        />
       <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="12" cy="12" r="5" fill="green"/>
  <g stroke="green" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="1" x2="12" y2="5" />
    <line x1="12" y1="19" x2="12" y2="23" />

    <line x1="1" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="23" y2="12" />

    <line x1="4.2" y1="4.2" x2="6.8" y2="6.8" />
    <line x1="17.2" y1="17.2" x2="19.8" y2="19.8" />

    <line x1="17.2" y1="6.8" x2="19.8" y2="4.2" />
    <line x1="4.2" y1="19.8" x2="6.8" y2="17.2" />
  </g>
</svg>

      </label>

      {/* ORANGE */}
<label className="switcher__option">
        <input
          className="switcher__input"
          type="radio"
          name="theme"
          value="orange"
          data-option="4"
          checked={theme === "orange"}
          onChange={() => setTheme("orange")}
        />
       <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="12" cy="12" r="5" fill="#FFD93B"/>
  <g stroke="#F4C534" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="1" x2="12" y2="5" />
    <line x1="12" y1="19" x2="12" y2="23" />

    <line x1="1" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="23" y2="12" />

    <line x1="4.2" y1="4.2" x2="6.8" y2="6.8" />
    <line x1="17.2" y1="17.2" x2="19.8" y2="19.8" />

    <line x1="17.2" y1="6.8" x2="19.8" y2="4.2" />
    <line x1="4.2" y1="19.8" x2="6.8" y2="17.2" />
  </g>
</svg>

      </label>
      
      <label className="switcher__option">
        <input
          className="switcher__input"
          type="radio"
          name="theme"
          value="gray"
          data-option="5"
          checked={theme === "gray"}
          onChange={() => setTheme("gray")}
        />
        <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="12" cy="12" r="5" fill="gray"/>
  <g stroke="gray" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="1" x2="12" y2="5" />
    <line x1="12" y1="19" x2="12" y2="23" />

    <line x1="1" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="23" y2="12" />

    <line x1="4.2" y1="4.2" x2="6.8" y2="6.8" />
    <line x1="17.2" y1="17.2" x2="19.8" y2="19.8" />

    <line x1="17.2" y1="6.8" x2="19.8" y2="4.2" />
    <line x1="4.2" y1="19.8" x2="6.8" y2="17.2" />
  </g>
</svg>

      </label>

       <label className="switcher__option">
        <input
          className="switcher__input"
          type="radio"
          name="theme"
          value="skyblue"
          data-option="6"
          checked={theme === "skyblue"}
          onChange={() => setTheme("skyblue")}
        />
        <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  xmlns="http://www.w3.org/2000/svg"
>
  <circle cx="12" cy="12" r="5" fill="skyblue"/>
  <g stroke="skyblue" strokeWidth="2" strokeLinecap="round">
    <line x1="12" y1="1" x2="12" y2="5" />
    <line x1="12" y1="19" x2="12" y2="23" />

    <line x1="1" y1="12" x2="5" y2="12" />
    <line x1="19" y1="12" x2="23" y2="12" />

    <line x1="4.2" y1="4.2" x2="6.8" y2="6.8" />
    <line x1="17.2" y1="17.2" x2="19.8" y2="19.8" />

    <line x1="17.2" y1="6.8" x2="19.8" y2="4.2" />
    <line x1="4.2" y1="19.8" x2="6.8" y2="17.2" />
  </g>
</svg>

      </label>
      
      <div className="switcher__filter">
        <svg>
          <filter id="switcher" primitiveUnits="objectBoundingBox">
            <feImage
              result="map"
              width="100%"
              height="100%"
              href="data:image/webp;base64,..."
            />
          </filter>
        </svg>
      </div>
    </fieldset>
  );
});

export default ToggleThemes;

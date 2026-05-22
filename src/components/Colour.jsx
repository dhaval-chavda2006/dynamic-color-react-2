import { useState } from "react"

function Colour() {
    const [bgColor, setBgColor] = useState("white")
  
    return (

        <div className="h-screen"style={{backgroundColor: bgColor}}>
            <button onClick={()=>{setBgColor("oklch(63.7% 0.237 25.331)")}} className="rounded bg-red-500 p-5 m-10 text-gray-100">Red</button>
            <button onClick={()=>{setBgColor("oklch(68.5% 0.169 237.323)")}} className="rounded bg-blue-500 p-5 m-10 text-gray-100">Blue</button>
            <button onClick={()=>{setBgColor("oklch(94.5% 0.129 101.54)")}} className="rounded bg-yellow-500 p-5 m-10 text-gray-100">Yellow</button>

        </div>
    );
};

export default Colour;
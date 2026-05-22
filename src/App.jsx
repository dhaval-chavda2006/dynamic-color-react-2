import { useState } from "react";
import "./index.css";
import Colour from "./components/Colour";

function App() {
  const [count,setCount] = useState(0)
  return (
    <>
     <Colour/>
    </>
  );
}

export default App;

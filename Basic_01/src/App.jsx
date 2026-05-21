import { useState } from "react";

function App() {

  let [counter,setCounter] = useState(0)

  const addValue =()=>{
    if(counter >= 20){
      console.log("dont go above 20");
    }
    else{
      setCounter(counter+1)
    }
  }

  
  const subtractValue =()=>{
    if(counter <= 0){
     console.log("negative")
    }
    else{
    setCounter(counter-1)
    }
  }


  return (
    <>
    <h1>C-O-U=N-T-E-R: {counter}</h1>

    <button onClick={addValue}>keep it up</button>
    <button onClick={subtractValue}>keep it down</button>

    <p>footer: {counter}</p>
    </>
  );
} 

export default App;

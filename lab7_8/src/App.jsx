import React from "react";
import { use } from "react";
import { useState } from "react";

function App() {
  /* You will need to use many state to keep the inut values and other needs */
  const [numa,setNuma] = useState("");
  const [numb,setNumb] = useState("");
  const [result,setResult] = useState("");
  const [error,setError] = useState(false);

  const handleCompute = () =>{
    if(isNaN(numa) || isNaN(numb) || numa === "" || numb ===""){
      setResult("Can't innput letter");
      setError(true);
    }else{
      setResult(Number(numa) + Number(numb));
      setError(fasle);
    }
  }
  /* You will need some function to handle the key pressed and button events */

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <br></br>
      <input type="text" placeholder="Enter number.." value={numa} onChange={(e)=>setNuma(e.target.value)} />
      <br></br>
      <label>B =</label>
      <br></br>
      <input type="text" placeholder="Enter number.." value={numb} onChange={(e)=>setNumb(e.target.value)} />

      <br></br>
      <label>A + B =</label>
      <br></br>
      {/* When Compute buton is clicked, this input display the sum of the 2 numbers, or the error message in RED */}
      <input disabled value={result} style={{color:error ? "red": "green" }} />
      <br></br>
      <button onClick={handleCompute} style={{color:"yellow"}}>Compute</button>
    </main>
  );
}

export default App;

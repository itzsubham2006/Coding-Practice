import { useState } from "react";

function App20(){

    const [val, updateVal] = useState("Subham Pathak")
    return(
       <div>
        <h1>Get your credentials</h1>
        <input type="text" value = {val} onChange={(event)=>updateVal(event.target.value)} placeholder="Enter your text" />

        <h1>{val}</h1>
        <button onClick={() => {updateVal('')}}>Clear</button>

       </div>
    )
}

export default App20;
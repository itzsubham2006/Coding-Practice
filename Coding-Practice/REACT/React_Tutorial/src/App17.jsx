import { useState } from "react";


function App17(){


    const [val, setValue] = useState("Subham Pathak")

    return(

        

        <div>

            <h1>Input Fields</h1>
            <input type="text" value={val} onChange={(event)=>setValue(event.target.value)} placeholder="Enter your text" />
               <h1>{val}</h1>
 
            <button onClick={()=>{setValue('')}}>Clear</button>

        </div>
    )
}

export default App17;
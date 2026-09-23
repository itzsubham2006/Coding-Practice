import User from "./user";

function App18(){
  
    let userObject = {
      
        age : 19,
        address : "Rowta",
        Course : "B.Tech"
    }

    return (

    <div>
        <h1>This is function 18</h1>
        <User name = {userObject.name} age = {userObject.age} address = {userObject.address} Course = {userObject.Course}/>

    </div>
        
    )


}

export default App18;
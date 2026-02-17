import { useState } from "react";
// usestate
function Counter(){
     const [count, setCount] = useState(0);

    //  event handlers
    const increase = () => setCount(count + 1);
    const decrease = () => setCount(count - 1);
    const reset = () => setCount(0);

    // Conditional rendering values

    let message;
    if (count > 10){
        message = <h3>High Value</h3>;
    }
    else if(count < 0){
        message = <h3>Negative Value</h3>;
    }
    else{
        message = <h3>Normal value</h3>;
    }
  

    return (
<>
        <style>
    {
        `
        button{
        margin: 20px;
        }
        `
    }
</style>
        
        <div style={{textAlign:"center", marginTop: "50px"}}>
            <h2>Count : {count}</h2>
            
            <button onClick={increase} >INCREMENT</button>
            <button onClick={decrease} >DECREMENT</button>
            <button onClick={reset}>RESET</button>
            {message}








        </div>


</>


    )















}
export default Counter;

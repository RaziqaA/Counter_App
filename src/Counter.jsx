import React, {useState} from "react";
function Counter () {
  const [count , updatecount] = useState(0);
  function increment () {
    updatecount(c => c+1);
  };
  function decrement () {
    updatecount(c => c > 0 ? c - 1 : 0);
  };
  function reset (){
    updatecount(0);
  };
    return (
        <div>
        <p>Count : {count} </p>
        <button onClick = {increment}>Increment</button>
        <button onClick ={decrement}>Decrement</button>
         <button onClick ={reset }>Reset</button>
    </div>
    
    );
 

}
export default Counter

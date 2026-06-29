import React ,{useState} from 'react'
function Clock(){
    const[count,setCount]=useState(0);
    function handleDecrease(){
        setCount(count-1);
    }
    
    function reset(){
        setCount(0);
    }


    
    
  return (
    <div style={{textAlign:"center",marginTop:"50px"}}>
        <h1>Counter clock</h1>
       <h1>{count}</h1>

      <button onClick={()=>setCount(count+1)}>+</button>
      <button onClick={handleDecrease}>-</button>
     <button onClick={reset}>0</button>

    </div>
  )
}

export default Clock

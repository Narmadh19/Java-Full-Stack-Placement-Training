
import React,{useState} from 'react';
export const Onchangeevent=()=>{
    const handlechange=(e)=>{
        document.getElementById("res").textContent=e.target.value; 
    }
    return(
        <div>
            <input type="text" onChange={handlechange}/> 
            {/* /WHILE TYPING EVERY LETTER,IT PRINTS OUT */}
            <h1 id="res"></h1>
        </div>
    )
}
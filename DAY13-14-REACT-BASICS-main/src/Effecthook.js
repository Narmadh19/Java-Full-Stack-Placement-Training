import React,{useState,useEffect} from 'react';
function Effecthook(){
    const[message,setMessage] = useState("Loading...");
    useEffect(()=>{
        const timer = setTimeout(()=>{ //builtin
            setMessage("Hello,this is useEffect in action!");},4000); //builtin 4000s it loads t=and print
            return ()=>clearTimeout(timer);//cleans up the message
        },[]);
        return (
            <div style={{textAlign:"center",marginTop:"500px"}}>
                <h1>{message}</h1>
            </div>
        );
    }
export default Effecthook;
//=======METHOD1
//     import React, { useState, useEffect } from "react";

// function Effecthook() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCount((c) => c + 1);
//     }, 3000);

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div
//       style={{
//         textAlign: "center",
//         marginTop: "100px",
//         border: "1px solid #ccc",
//         width: "250px",
//         margin: "100px auto",
//         padding: "20px",
//         borderRadius: "10px",
//       }}
//     >
//       <h1>Auto Counter</h1>
//       <h2>{count}</h2>
//       <p>Updates every 2 seconds</p>
//     </div>
//   );
// }

// export default Effecthook;
//=====METHOD2
// import React from 'react'

// export const Clock = () => {
//     var  num=0;
//     function plus(){
//         num=num+1
//         document.getElementById("res").textContent=num
//     }
//     function minus(){
//         num=num-1
//         document.getElementById("res").textContent=num
//     }

//   return (
//     <div>
//     <button onClick={plus}>+</button>
//     <button onClick={minus}>-</button>
//     <h1 id="res">0</h1>
//     </div>
//   );
// }
//========METHOD3
// import React from 'react';
// export const Compute =()=>
// {
//     const n=300
//     const handleClick=()=>{
//         document.getElementById("res").src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFQLcJ1qnAUVtgFqNmazjnyycV4_X-Zg2xxw&s&quot;
//     }
//     return(
//         <div>
//         <h1>Event handling:</h1>
//          <img id="res" onClick={handleClick} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTKBG31ebB3TtvujGzoS2l99z4Q1ez7902rWQ&s"></img&gt;
//          </div>
//     );
// }
//=======METHOD4
// import React, { useState, useEffect } from 'react';

// function Effecthookeg() {
//   const [message, setMessage] = useState(
//     'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXkPl2JGBY6caNkzmyGBA8RLBxACiHRKpZG2ngswZUIQ&s=10&#39;
//   );

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setMessage((img) =>
//         img ===
//         'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXkPl2JGBY6caNkzmyGBA8RLBxACiHRKpZG2ngswZUIQ&s=10&#39;
//           ? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJeEt_Z-BXS4vc2R-Ryg8iaqFYDuQKYZ0-qM5J2RMzzA&s=10&#39;
//           : 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXkPl2JGBY6caNkzmyGBA8RLBxACiHRKpZG2ngswZUIQ&s=10&#39;
//       );
//     }, 2000); // change every 2 seconds

//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <div style={{ textAlign: 'center', marginTop: '0px' }}>
//       <h1>Golden Retriever</h1>

//       <img
//         src={message}
//         alt="Golden Retriever"
//         style={{
//           width: '600px',
//           height: '600px'
//         }}
//       />
//     </div>
//   );
// }

// export default Effecthookeg;
//USE THIS ONLY IF APP.JS HAS ITS FUNCTION IMPORT
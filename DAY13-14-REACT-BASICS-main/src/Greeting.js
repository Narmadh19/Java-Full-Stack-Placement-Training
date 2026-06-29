import React from 'react'
// here props are passed btw component "greetings" to "app"
export const Greeting = (props) => { 
  return (
    <div>
      <h1>Hello,{props.name}!</h1>
      <p>You are{props.age}years old</p>
    </div>
  );
}


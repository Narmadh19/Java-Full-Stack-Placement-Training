import React, { useState, useEffect } from "react";

function Neweffect() {
  const [message, setMessage] = useState("📖Opening book");//initial state
  //what to display after initial state
  useEffect(() => {
    const timer = setInterval(() => {
      setMessage((prev) =>
        prev === "📖Opening book"
          ? "😢📗Closing book after reading one line!" //for for particular time intervall
          : "📖Opening book"
      );
    }, 2000);

    return () => clearInterval(timer); //cleansup the timer,stops at initial state
  }, []); //[]->DEPENDDENCY ARRYA ->TO AVOID INFINITE LOOPS IN BACKEND

  return (
    <div style={{ textAlign: "center", marginTop: "200px" }}>
      <h1>{message}</h1>
    </div>
  );
}

export default Neweffect;
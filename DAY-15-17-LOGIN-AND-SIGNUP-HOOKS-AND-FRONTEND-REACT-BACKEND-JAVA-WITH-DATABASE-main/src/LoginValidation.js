import React from "react";

export const LoginValidation = () => {
  const handleclick = () => {
    fetch("http://localhost:8091/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        task: document.getElementById("1").value,
        name: document.getElementById("2").value,
        duedate: document.getElementById("3").value,
        addtask: document.getElementById("4").value,
      }),
    })
      .then((res) => res.text())
      .then((data) => alert(data));
  };

  return (
    <div>
      <label>Enter Task:</label>
      <input type="text" id="1" />
      <br />

      <label>Enter name:</label>
      <input type="text" id="2" />
      <br />

      <label>Enter due date:</label>
      <input type="date" id="3" />
      <br />

      <label>Enter add task:</label>
      <input type="text" id="4" />
      <br />

      <button onClick={handleclick}>Get Records</button>
    </div>
  );
};

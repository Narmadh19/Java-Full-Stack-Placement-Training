import React from "react";

export const Home = () => {

  const handleclick = () => {
    fetch("http://localhost:8091/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        taskname: document.getElementById("1").value,
        nameofperson: document.getElementById("2").value,
        duedate: document.getElementById("3").value,
        addtask: document.getElementById("4").value
      })
    })
      .then(res => res.text())
      .then(data => alert(data));
  };

  return (
    <div>
      <h2>Task Entry</h2>

      <input type="text" id="1" placeholder="Task Name" />
      <br /><br />

      <input type="text" id="2" placeholder="Person Name" />
      <br /><br />

      <input type="date" id="3" />
      <br /><br />

      <input type="text" id="4" placeholder="Add Task" />
      <br /><br />

      <button onClick={handleclick}>
        Get Record
      </button>
    </div>
  );
};
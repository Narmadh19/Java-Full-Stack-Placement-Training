import React, { useState } from "react";

function Frontfobackendsyl() {
  const [msg, setMsg] = useState("");
  const [newMsg, setNewMsg] = useState("");
  const [record, setRecords] = useState([]);

  function getMessage() {
    fetch("http://localhost:8090/hello")
      .then((res) => res.text())
      .then((data) => setMsg(data));
  }

  function saveMessage() {
    fetch("http://localhost:8090/hello", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: newMsg }),
    })
      .then((res) => res.text())
      .then((data) => {
        alert(data);
        setNewMsg("");
      });
  }

  function showMessage() {
  fetch("http://localhost:8090/messages")
    .then((res) => res.json())
    .then((data) => {
      console.log(data);   // Check console
      setRecords(data);
    })
    .catch((err) => console.log(err));
}

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>This is REACT FRONT END</h1>

      <button onClick={getMessage}>Get Backend Message</button>
      <p>Message from backend: {msg}</p>

      <input
        type="text"
        placeholder="New message"
        value={newMsg}
        onChange={(e) => setNewMsg(e.target.value)}
      />

      <button onClick={saveMessage}>Save to DB</button>

      <br /><br />

      <button onClick={showMessage}>Show Messages</button>

      {record.map((item) => (
  <div key={item.id}>
    {item.id} : {item.text}
  </div>
))}
<p>Records Count: {record.length}</p>
    </div>
  );
}

export default Frontfobackendsyl;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export const LoginHook = () => {
  const [user, setUser] = useState("");
  const [pswd, setPswd] = useState("");

  const navigate = useNavigate();

  const handleclick = () => {
    if (user === "mybatch" && pswd === "happy@123") {
      alert("Login Successful");
      navigate("/home");
    } else {
      alert("Login Failed");
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <input
        type="text"
        placeholder="Username"
        value={user}
        onChange={(e) => setUser(e.target.value)}
      />

      <br /><br />

      <input
        type="password"
        placeholder="Password"
        value={pswd}
        onChange={(e) => setPswd(e.target.value)}
      />

      <br /><br />

      <button onClick={handleclick}>Login</button>
    </div>
  );
};
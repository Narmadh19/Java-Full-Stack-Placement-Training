import React from "react";
import { Link } from "react-router-dom";

export const Welcome = () => {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "100px",
      }}
    >
      <h1>✨ Welcome to My App ✨</h1>

      <h3>Do you already have an account?</h3>

      <div style={{ marginTop: "30px" }}>
        <Link to="/login">
          <button>Login</button>
        </Link>

        <span style={{ margin: "15px" }}></span>

        <Link to="/signup">
          <button>Sign Up</button>
        </Link>
      </div>
    </div>
  );
};
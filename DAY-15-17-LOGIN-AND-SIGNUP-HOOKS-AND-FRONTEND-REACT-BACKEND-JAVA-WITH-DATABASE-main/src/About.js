import React from 'react';

export const About = () => {
  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
        backgroundColor: "#fff7ed",
        borderRadius: "15px",
        marginTop: "20px"
      }}
    >
      <h1 style={{ color: "#ea580c" }}>ℹ️ About Us</h1>
      <p style={{ fontSize: "18px", color: "#555" }}>
        We love creating modern web applications using React.
      </p>
      <p style={{ fontSize: "16px", color: "#777" }}>
        This project demonstrates navigation using React Router DOM.
      </p>
    </div>
  );
};
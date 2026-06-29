import React from 'react';

export const Contact = () => {
  return (
    <div
      style={{
        padding: "40px",
        textAlign: "center",
        backgroundColor: "#ecfdf5",
        borderRadius: "15px",
        marginTop: "20px"
      }}
    >
      <h1 style={{ color: "#059669" }}>📞 Contact Us</h1>
      <p style={{ fontSize: "18px", color: "#555" }}>
        We'd love to hear from you!
      </p>
      <p style={{ fontSize: "16px", color: "#777" }}>
        📧 reactdemo@gmail.com
      </p>
      <p style={{ fontSize: "16px", color: "#777" }}>
        📱 +91 98765 43210
      </p>
      <p style={{ fontSize: "16px", color: "#777" }}>
        📍 Chennai, Tamil Nadu
      </p>
    </div>
  );
};
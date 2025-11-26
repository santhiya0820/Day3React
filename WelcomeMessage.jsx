// WelcomeMessage.jsx
import React from "react";

function WelcomeMessage() {
  let messageStyle = {
    color: "white",
    backgroundColor: "#4CAF50",
    padding: "20px",
    textAlign: "center",
    borderRadius: "10px",
    fontSize: "24px",
    fontFamily: "Arial, sans-serif"
  };

  return <div style={messageStyle}>Welcome to React Learning!</div>;
};

export default WelcomeMessage;
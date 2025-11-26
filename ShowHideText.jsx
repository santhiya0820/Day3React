// ShowHideText.jsx
import React, { useState } from "react";

function ShowHideText  () {
  // Boolean variable to control visibility
  let [isVisible, setIsVisible] = useState(true);

  function toggleVisibility() {
    setIsVisible(!isVisible);
  };

  let textStyle = {
    color: "#333",
    fontSize: "20px",
    textAlign: "center",
    marginTop: "20px",
    fontFamily: "Arial, sans-serif"
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <button onClick={toggleVisibility} style={{ padding: "10px 20px", cursor: "pointer" }}>
        {isVisible ? "Hide Text" : "Show Text"}
      </button>

      {isVisible && <div style={textStyle}>Hello, World!</div>}
    </div>
  );
};

export default ShowHideText;
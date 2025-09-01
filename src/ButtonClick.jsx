import React from "react";

const ButtonClick = () => {
  return (
    <div>
      <button
        onClick={() => {
          console.log("button is clicked");
        }}
      >
        Click Me
      </button>
    </div>
  );
};

export default ButtonClick;

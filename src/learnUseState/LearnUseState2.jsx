import React, { useState } from "react";

const LearnUseState2 = () => {
  let [count, setCount] = useState(0);
  return (
    <div>
      <p>count is {count}</p>
      <button
        onClick={() => {
          setCount(count + 1);
        }}
      >
        Increment
      </button>
      <button
        onClick={() => {
          setCount(count - 1);
        }}
      >
        Decrement
      </button>
    </div>
  );
};

export default LearnUseState2;

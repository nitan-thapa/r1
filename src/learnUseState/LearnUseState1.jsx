import React, { useState } from "react";

const LearnUseState1 = () => {
  let [name, setName] = useState("nitan");
  return (
    <div>
      <p> name is {name}</p>
      <button
        onClick={() => {
          setName("ram");
        }}
      >
        Change Name
      </button>
    </div>
  );
};

export default LearnUseState1;

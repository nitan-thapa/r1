import React from "react";

/* 
gender
  male => "He"
  female => "She"
  else    => "They"
*/

const TernaryOperator = () => {
  let age = 20;
  let isMarried = false;

  return (
    <div>
      {age >= 18 ? <p>He can vote</p> : <p>He can't vote</p>}
      {isMarried === true ? <p>Married</p> : <p>Unmarried</p>}

      {age >= 0 && age <= 16 ? (
        <p>child</p>
      ) : age >= 17 && age <= 60 ? (
        <p>adult</p>
      ) : (
        <p>old</p>
      )}
      
    </div>
  );
};

export default TernaryOperator;

// import React from "react";

// const ReadAllProduct = () => {
//   let products = [
//     { id: 1, name: "laptop", price: 100000, color: "green" },
//     { id: 2, name: "mobile", price: 50000, color: "black" },
//     { id: 3, name: "watch", price: 20000, color: "black" },
//     { id: 4, name: "tablet", price: 30000, color: "black" },
//   ];

//   return (
//     <div>
//       <div className="card-container">
//         {products.map((value, i) => {
//           return (
//             <div key={i} className="card">
//               <p>name is {value.name}</p>
//               <p>price is {value.price}</p>
//               <p>color is {value.color}</p>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default ReadAllProduct;

import React from "react";

const ReadAllProduct = () => {
  let products = [
    { id: 1, name: "laptop", price: 100000, color: "green" },
    { id: 2, name: "mobile", price: 50000, color: "black" },
    { id: 3, name: "watch", price: 20000, color: "black" },
    { id: 4, name: "tablet", price: 30000, color: "black" },
  ];

  //   filter those  product whose color is black
  return (
    <div>
      <div className="card-container">
        {products
          .filter((value, i) => {
            if (value.color === "black") {
              return true;
            } else {
              return false;
            }
          })
          .map((value, i) => {
            return (
              <div key={i} className="card">
                <p>name is {value.name}</p>
                <p>price is NRs. {value.price}</p>
                <p>color is {value.color}</p>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default ReadAllProduct;

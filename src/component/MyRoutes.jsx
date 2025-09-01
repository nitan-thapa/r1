import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import Job from "./Job";
import SchoolDetails from "./school/SchoolDetails";
import ReadAllSchool from "./school/ReadAllSchool";
import CreateSchool from "./school/CreateSchool";
import UpdateSchool from "./school/UpdateSchool";

/* 

localhost:8000/school => School Listing Page
localhost:8000/school/:id => School Detail Page
localhost:8000/school/create => School create Page
localhost:8000/school/update/:id => School update Page



localhost:8000/college => college Listing Page
localhost:8000/college/:id => college Detail Page
localhost:8000/college/create => college create Page
localhost:8000/college/update/:id => college update Page



localhost:8000/propery => propery Listing Page
localhost:8000/propery/:id => propery Detail Page
localhost:8000/propery/create => propery create Page
localhost:8000/propery/update/:id => propery update Page






*/
const MyRoutes = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home></Home>}></Route>
        <Route
          path="/contact"
          element={<div>This is contact page</div>}
        ></Route>
        <Route path="/about" element={<div>This is about page</div>}></Route>
        <Route path="/login" element={<div>This is login page</div>}></Route>
        <Route path="/job/:id" element={<Job></Job>}></Route>
        {/* localhost:5173/job/12342342134 */}

        <Route path="/school" element={<ReadAllSchool></ReadAllSchool>}></Route>
        <Route
          path="/school/:id"
          element={<SchoolDetails></SchoolDetails>}
        ></Route>
        <Route
          path="/school/create"
          element={<CreateSchool></CreateSchool>}
        ></Route>
        <Route
          path="/school/update/:id"
          element={<UpdateSchool></UpdateSchool>}
        ></Route>

        <Route path="*" element={<div>404 page not found</div>}></Route>
      </Routes>
    </div>
  );
};

export default MyRoutes;

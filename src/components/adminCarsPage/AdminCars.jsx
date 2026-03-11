import { useEffect, useState } from "react";
import "./AdminCars.css";
import Navbar from "../Navbar.jsx";
import AdminSidebar from "../adminProfilePage/AdminSidebar.jsx";
import AdminCarsDisplay from "./AdminCarsDisplay.jsx";

function AdminCars() {
  const carBackGround = "/img/background/image 35.svg";

  return (
    <>
      <Navbar />
      <div className="adminCarsPage-backGround">
        <img className="thecar-background" src={carBackGround} />
        <div className="admin-sideBar">
          <AdminSidebar />
        </div>
        <div
          className="adminCarsPage-container"
          data-aos="fade-left"
          data-aos-once="true"
        >
          <AdminCarsDisplay />
        </div>
      </div>
    </>
  );
}

export default AdminCars;

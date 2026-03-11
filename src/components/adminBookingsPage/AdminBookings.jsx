import { useEffect, useState } from "react";
import "./AdminBookings.css";
import Navbar from "../Navbar.jsx";
import AdminSidebar from "../adminProfilePage/AdminSidebar.jsx";
import AdminBookingsDisplay from "./AdminBookingsDisplay.jsx";

function AdminBookings() {
  const carBackGround = "/img/background/image 35.svg";

  return (
    <>
      <Navbar />
      <div className="adminBookingsPage-backGround">
        <img className="thecar-background" src={carBackGround} />
        <div className="admin-sideBar">
          <AdminSidebar />
        </div>
        <div
          className="adminBookingsPage-container"
          data-aos="fade-left"
          data-aos-once="true"
        >
          <AdminBookingsDisplay />
        </div>
      </div>
    </>
  );
}

export default AdminBookings;

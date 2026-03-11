import { useEffect, useState } from "react";
import "./AdminRenters.css";
import Navbar from "../Navbar.jsx";
import AdminSidebar from "../adminProfilePage/AdminSidebar.jsx";
import AdminRentersDisplay from "./AdminRentersDisplay.jsx";

function AdminRenters() {
  const carBackGround = "/img/background/image 35.svg";

  return (
    <>
      <Navbar />
      <div className="adminRentersPage-backGround">
        <img className="thecar-background" src={carBackGround} />
        <div className="admin-sideBar">
          <AdminSidebar />
        </div>
        <div
          className="adminRentersPage-container"
          data-aos="fade-left"
          data-aos-once="true"
        >
          <AdminRentersDisplay />
        </div>
      </div>
    </>
  );
}

export default AdminRenters;

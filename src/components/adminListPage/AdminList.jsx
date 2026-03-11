import { useEffect, useState } from "react";
import "./AdminList.css";
import Navbar from "../Navbar.jsx";
import AdminSidebar from "../adminProfilePage/AdminSidebar.jsx";
import AdminListDisplay from "./AdminListDisplay.jsx";

function AdminList() {
  const carBackGround = "/img/background/image 35.svg";

  return (
    <>
      <Navbar />
      <div className="adminListPage-backGround">
        <img className="thecar-background" src={carBackGround} />
        <div className="admin-sideBar">
          <AdminSidebar />
        </div>
        <div
          className="adminListPage-container"
          data-aos="fade-left"
          data-aos-once="true"
        >
          <AdminListDisplay />
        </div>
      </div>
    </>
  );
}

export default AdminList;

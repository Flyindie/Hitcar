import { useEffect, useState } from "react";
import "./AdminMembers.css";
import Navbar from "../Navbar.jsx";
import AdminSidebar from "../adminProfilePage/AdminSidebar.jsx";
import AdminMembersDisplay from "./AdminMembersDisplay.jsx";

function AdminMembers() {
  const carBackGround = "/img/background/image 35.svg";

  return (
    <>
      <Navbar />
      <div className="adminMembersPage-backGround">
        <img className="thecar-background" src={carBackGround} />
        <div className="admin-sideBar">
          <AdminSidebar />
        </div>
        <div
          className="adminMembersPage-container"
          data-aos="fade-left"
          data-aos-once="true"
        >
          <AdminMembersDisplay />
        </div>
      </div>
    </>
  );
}

export default AdminMembers;

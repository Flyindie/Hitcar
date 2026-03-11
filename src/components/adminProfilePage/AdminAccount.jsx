import { useEffect, useState } from "react";
import "./AdminAccount.css";
import Navbar from "../Navbar.jsx";
import AdminSidebar from "./AdminSidebar.jsx";
import AdminProfile from "./AdminProfile.jsx";

function AdminAccount() {
  const carBackGround = "/img/background/image 35.svg";

  return (
    <>
      <Navbar />
      <div className="AdminAccount-backGround">
        <img className="thecar-background" src={carBackGround} />
        <div data-aos="fade-left">
          <AdminProfile />
          <div className="Admin-profile-container">
            <a href="">Delete My Account</a>
            <p className="Admin-profile-title">
              Once deleted, all account information will be removed. You will
              not be able to recover this information
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminAccount;

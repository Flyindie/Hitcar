import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./AdminSidebar.css";

function AdminSidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const AdminmemberImg = "/img/symbol/Admin.svg";

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <div>
      <div className="admin-account">
        <img src={AdminmemberImg} />
        <span>Admin</span>
      </div>
      <div className="admin-menu">
        <div className="admin-sidebar-container">
          <button
            className={`admin-top-btn admin-btn ${isActive("/admin/bookings") ? "active" : ""}`}
            onClick={() => navigate("/admin/bookings")}
          >
            Bookings
          </button>
          <button
            className={`admin-top-btn admin-btn ${isActive("/admin/members") ? "active" : ""}`}
            onClick={() => navigate("/admin/members")}
          >
            Members
          </button>
          <button
            className={`admin-top-btn admin-btn ${isActive("/admin/cars") ? "active" : ""}`}
            onClick={() => navigate("/admin/cars")}
          >
            Cars
          </button>
          <button
            className={`admin-top-btn admin-btn ${isActive("/admin") ? "active" : ""}`}
            onClick={() => navigate("/admin")}
          >
            Admin List
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminSidebar;

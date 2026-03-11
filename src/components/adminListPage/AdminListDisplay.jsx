"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./AdminListDisplay.css";

function AdminListDisplay() {
  const [admins, setAdmins] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [viewMode, setViewMode] = useState(false);

  const moreIcon = "/img/symbol/threePointIcon.svg";
  const profileImg = "/img/NewProfile2.svg";

  useEffect(() => {
    fetchAdmins();
  }, []);

  const fetchAdmins = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/auth/admin/users",
        {
          withCredentials: true,
        },
      );
      // Backend returns { users: [...] }
      const usersData = response.data.users || response.data;
      // Filter only admins (status === 'Admin')
      const adminsOnly = usersData.filter((user) => user.status === "Admin");
      setAdmins(adminsOnly);
    } catch (error) {
      console.error("Error fetching admins:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to load admins",
        "error",
      );
    }
  };

  const handleViewAdmin = (admin) => {
    setCurrentAdmin(admin);
    setViewMode(true);
    setShowModal(true);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="adminList-display">
      <div className="adminList-headerContainer">
        <h1 className="adminList-header">Admin list</h1>
      </div>

      {admins.length === 0 ? (
        <div className="adminList-noData">
          <p>No admins found</p>
        </div>
      ) : (
        admins.map((admin) => (
          <div
            key={admin.user_id}
            className="adminList-columnContainer"
            onClick={() => handleViewAdmin(admin)}
          >
            <div className="adminList-columnHeader">
              <img
                className="adminList-columnImg"
                src={
                  admin.img_path
                    ? `http://localhost:3000/${admin.img_path}`
                    : profileImg
                }
                alt="Admin Profile"
              />
              <div>
                <h3 className="adminList-column-header">
                  {admin.display_name || admin.name || admin.email}
                </h3>
                <p className="adminList-column-detail">{admin.email}</p>
              </div>
            </div>
            <button
              className="adminList-makeCustomerBtn"
              onClick={async (e) => {
                e.stopPropagation();
                try {
                  await axios.put(
                    "http://localhost:3000/auth/admin/status",
                    { email: admin.email, status: "customer" },
                    { withCredentials: true }
                  );
                  Swal.fire("Success", "เปลี่ยนสถานะเป็น Customer สำเร็จ", "success");
                  fetchAdmins();
                } catch (err) {
                  Swal.fire("Error", "เปลี่ยนสถานะไม่สำเร็จ", "error");
                }
              }}
            >
              Remove Admin
            </button>
          </div>
        ))
      )}

      {/* View Modal */}
      {showModal && currentAdmin && (
        <div className="adminList-modal" onClick={() => setShowModal(false)}>
          <div
            className="adminList-modalContent"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="adminList-modalHeader">
              <h2>Admin Details</h2>
              <button
                className="adminList-closeBtn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <div className="adminList-viewContent">
              <div className="adminList-profileHeader">
                <img
                  src={
                    currentAdmin.img_path
                      ? `http://localhost:3000/${currentAdmin.img_path}`
                      : profileImg
                  }
                  alt="Profile"
                  className="adminList-profileImg"
                />
                <div>
                  <h3>
                    {currentAdmin.display_name ||
                      currentAdmin.name ||
                      "No Name"}
                  </h3>
                  <p className="adminList-badge-admin">Admin</p>
                </div>
              </div>

              <div className="adminList-viewSection">
                <h3>Account Information</h3>
                <p>
                  <strong>User ID:</strong> {currentAdmin.user_id}
                </p>
                <p>
                  <strong>Email:</strong> {currentAdmin.email}
                </p>
                <p>
                  <strong>Status:</strong> {currentAdmin.status}
                </p>
              </div>

              <div className="adminList-viewSection">
                <h3>Personal Information</h3>
                <p>
                  <strong>Display Name:</strong>{" "}
                  {currentAdmin.display_name || "N/A"}
                </p>
                <p>
                  <strong>Name:</strong> {currentAdmin.name || "N/A"}
                </p>
                <p>
                  <strong>Surname:</strong> {currentAdmin.surname || "N/A"}
                </p>
                <p>
                  <strong>Gender:</strong> {currentAdmin.gender || "N/A"}
                </p>
                <p>
                  <strong>Region:</strong> {currentAdmin.region || "N/A"}
                </p>
              </div>

              <div className="adminList-viewSection">
                <h3>Contact Information</h3>
                <p>
                  <strong>Phone:</strong> {currentAdmin.phone || "N/A"}
                </p>
              </div>

              <div className="adminList-viewSection">
                <h3>Account Details</h3>
                <p>
                  <strong>Created At:</strong>{" "}
                  {formatDate(currentAdmin.created_at)}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminListDisplay;

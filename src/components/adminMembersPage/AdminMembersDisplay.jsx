"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./AdminMembersDisplay.css";

function AdminMembersDisplay() {
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [viewMode, setViewMode] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentMember, setCurrentMember] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    email: "",
    status: "",
    role: "",
  });

  const profileImg = "/img/NewProfile2.svg";

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/auth/admin/users",
        {
          withCredentials: true,
        },
      );
      // Backend returns { users: [...] }
      const usersData = response.data.users || response.data;
      // Filter only members (not admins) - check 'status' field instead of 'role'
      const membersOnly = usersData.filter((user) => user.status !== "Admin");
      setMembers(membersOnly);
    } catch (error) {
      console.error("Error fetching members:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to load members",
        "error",
      );
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleViewMember = (member) => {
    setViewMode(true);
    setEditMode(false);
    setCurrentMember(member);
    setShowModal(true);
  };

  const handleEditMember = (member) => {
    setViewMode(false);
    setEditMode(true);
    setCurrentMember(member);
    setFormData({
      email: member.email || "",
      status: member.status || "",
      role: member.role || "user",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Backend expects id in body, not URL
      await axios.put(
        "http://localhost:3000/auth/admin/status",
        {
          id: currentMember.user_id,
          status: formData.status,
        },
        {
          withCredentials: true,
        },
      );
      Swal.fire("Success", "Member updated successfully", "success");
      setShowModal(false);
      fetchMembers();
    } catch (error) {
      console.error("Error updating member:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to update member",
        "error",
      );
    }
  };

  const handleDeleteMember = async (userId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This will permanently delete the member account!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(
          `http://localhost:3000/auth/users/delete/${userId}`,
          {
            withCredentials: true,
          },
        );
        Swal.fire("Deleted!", "Member has been deleted.", "success");
        fetchMembers();
      } catch (error) {
        console.error("Error deleting member:", error);
        Swal.fire("Error", "Failed to delete member", "error");
      }
    }
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    const newStatus = currentStatus === "active" ? "inactive" : "active";

    try {
      // Backend expects id in body, not URL
      await axios.put(
        "http://localhost:3000/auth/admin/status",
        {
          id: userId,
          status: newStatus,
        },
        {
          withCredentials: true,
        },
      );
      Swal.fire(
        "Success",
        `Member ${newStatus === "active" ? "activated" : "deactivated"} successfully`,
        "success",
      );
      fetchMembers();
    } catch (error) {
      console.error("Error toggling status:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to update member status",
        "error",
      );
    }
  };

  const filteredMembers = members.filter((member) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      member.user_id?.toString().includes(searchLower) ||
      member.email?.toLowerCase().includes(searchLower) ||
      member.status?.toLowerCase().includes(searchLower)
    );
  });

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
    <div className="adminMembers-display">
      <div className="adminMembers-headerContainer">
        <h1 className="adminMembers-header">Members Management</h1>
        <input
          type="text"
          className="adminMembers-searchInput"
          placeholder="Search by ID, email, status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="adminMembers-listContainer">
        {filteredMembers.map((member) => (
          <div key={member.user_id} className="adminMembers-columnContainer">
            <div className="adminMembers-columnHeader">
              <img
                className="adminMembers-columnImg"
                src={`http://localhost:3000/${member.img_path}` || profileImg}
                alt="Profile"
              />
              <div className="adminMembers-columnInfo">
                <h3 className="adminMembers-column-header">
                  {member.display_name || member.email}
                </h3>
                <p className="adminMembers-column-detail">
                  <strong>Email:</strong> {member.email}
                </p>
                <p className="adminMembers-column-detail">
                  <strong>User ID:</strong> {member.user_id}
                </p>
                <p className="adminMembers-column-detail">
                  <strong>Joined:</strong> {formatDate(member.created_at)}
                </p>
              </div>
            </div>
            <div className="adminMembers-actions">
              <button
                className="adminMembers-viewBtn"
                onClick={() => handleViewMember(member)}
              >
                View
              </button>
              {member.status !== "Admin" && (
                <button
                  className="adminMembers-makeAdminBtn"
                  onClick={async () => {
                    try {
                      await axios.put(
                        "http://localhost:3000/auth/admin/status",
                        { email: member.email, status: "Admin" },
                        { withCredentials: true }
                      );
                      Swal.fire("Success", "เปลี่ยนสถานะเป็น Admin สำเร็จ", "success");
                      fetchMembers();
                    } catch (err) {
                      Swal.fire("Error", "เปลี่ยนสถานะไม่สำเร็จ", "error");
                    }
                  }}
                >
                  Make Admin
                </button>
              )}
            </div>
          </div>
        ))}

        {filteredMembers.length === 0 && (
          <div className="adminMembers-noData">
            <p>No members found</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && currentMember && (
        <div className="adminMembers-modal">
          <div className="adminMembers-modalContent">
            <div className="adminMembers-modalHeader">
              <h2>{viewMode ? "Member Details" : "Edit Member"}</h2>
              <button
                className="adminMembers-closeBtn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            {viewMode ? (
              <div className="adminMembers-viewContent">
                <div className="adminMembers-profileHeader">
                  <img
                    src={`http://localhost:3000/${currentMember.img_path}` || profileImg}
                    alt="Profile"
                    className="adminMembers-profileImg"
                  />
                  <div>
                    <h3>{currentMember.display_name || "No Name"}</h3>
                    <p
                      className={`adminMembers-badge-${currentMember.status?.toLowerCase()}`}
                    >
                      {currentMember.status || "active"}
                    </p>
                  </div>
                </div>

                <div className="adminMembers-viewSection">
                  <h3>Account Information</h3>
                  <p>
                    <strong>User ID:</strong> {currentMember.user_id}
                  </p>
                  <p>
                    <strong>Email:</strong> {currentMember.email}
                  </p>
                  <p>
                    <strong>Role:</strong> {currentMember.role || "user"}
                  </p>
                  <p>
                    <strong>Status:</strong> {currentMember.status || "active"}
                  </p>
                </div>

                <div className="adminMembers-viewSection">
                  <h3>Personal Information</h3>
                  <p>
                    <strong>Display Name:</strong>{" "}
                    {currentMember.display_name || "N/A"}
                  </p>
                  <p>
                    <strong>Gender:</strong> {currentMember.gender || "N/A"}
                  </p>
                  <p>
                    <strong>Date of Birth:</strong>{" "}
                    {currentMember.date_of_birth || "N/A"}
                  </p>
                  <p>
                    <strong>Country:</strong> {currentMember.country || "N/A"}
                  </p>
                </div>

                <div className="adminMembers-viewSection">
                  <h3>Contact Information</h3>
                  <p>
                    <strong>Phone:</strong>{" "}
                    {currentMember.phone_number || "N/A"}
                  </p>
                  <p>
                    <strong>Linked Email:</strong>{" "}
                    {currentMember.linked_email || currentMember.email}
                  </p>
                </div>

                <div className="adminMembers-viewSection">
                  <h3>Account Details</h3>
                  <p>
                    <strong>Created At:</strong>{" "}
                    {formatDate(currentMember.created_at)}
                  </p>
                  <p>
                    <strong>Last Updated:</strong>{" "}
                    {formatDate(currentMember.updated_at)}
                  </p>
                </div>

                <div className="adminMembers-viewActions">
                  <button
                    className="adminMembers-editFromViewBtn"
                    onClick={() => {
                      setViewMode(false);
                      setEditMode(true);
                      setFormData({
                        email: currentMember.email || "",
                        status: currentMember.status || "",
                        role: currentMember.role || "user",
                      });
                    }}
                  >
                    Edit Member
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="adminMembers-formGrid">
                  <div className="adminMembers-formGroup">
                    <label>Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      disabled
                    />
                    <small style={{ color: "#999", marginTop: "5px" }}>
                      Email cannot be changed
                    </small>
                  </div>
                  <div className="adminMembers-formGroup">
                    <label>Status</label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                      <option value="suspended">Suspended</option>
                      <option value="banned">Banned</option>
                    </select>
                  </div>
                </div>
                <div className="adminMembers-formActions">
                  <button
                    type="button"
                    className="adminMembers-cancelBtn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="adminMembers-submitBtn">
                    Update Member
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminMembersDisplay;

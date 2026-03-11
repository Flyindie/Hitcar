"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./AdminRentersDisplay.css";

function AdminRentersDisplay() {
  const [renters, setRenters] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentRenter, setCurrentRenter] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    surname: "",
    age: "",
    email: "",
    phone: "",
    license_number: "",
  });

  const profileImg = "/img/NewProfile2.svg";

  useEffect(() => {
    fetchRenters();
  }, []);

  const fetchRenters = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/drivers", {
        withCredentials: true,
      });
      setRenters(response.data);
    } catch (error) {
      console.error("Error fetching renters:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to load renters",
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

  const handleAddRenter = () => {
    setEditMode(false);
    setFormData({
      name: "",
      surname: "",
      age: "",
      email: "",
      phone: "",
      license_number: "",
    });
    setShowModal(true);
  };

  const handleEditRenter = (renter) => {
    setEditMode(true);
    setCurrentRenter(renter);
    setFormData({
      name: renter.name,
      surname: renter.surname,
      age: renter.age,
      email: renter.email,
      phone: renter.phone || "",
      license_number: renter.license_number || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editMode) {
        // Update renter
        await axios.put(
          `http://localhost:3000/api/drivers/update/${currentRenter.driver_id}`,
          formData,
          {
            withCredentials: true,
          },
        );
        Swal.fire("Success", "Renter updated successfully", "success");
      } else {
        // Create renter
        await axios.post("http://localhost:3000/api/drivers/create", formData, {
          withCredentials: true,
        });
        Swal.fire("Success", "Renter added successfully", "success");
      }
      setShowModal(false);
      fetchRenters();
    } catch (error) {
      console.error("Error saving renter:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to save renter",
        "error",
      );
    }
  };

  const handleDeleteRenter = async (driverId) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        await axios.delete(
          `http://localhost:3000/api/drivers/delete/${driverId}`,
          {
            withCredentials: true,
          },
        );
        Swal.fire("Deleted!", "Renter has been deleted.", "success");
        fetchRenters();
      } catch (error) {
        console.error("Error deleting renter:", error);
        Swal.fire(
          "Error",
          error.response?.data?.message || "Failed to delete renter",
          "error",
        );
      }
    }
  };

  return (
    <div className="adminRenters-display">
      <div className="adminRenters-headerContainer">
        <h1 className="adminRenters-header">Renters Management</h1>
        <button className="adminRenters-addBtn" onClick={handleAddRenter}>
          + Add Renter
        </button>
      </div>

      <div className="adminRenters-listContainer">
        {renters.map((renter) => (
          <div key={renter.driver_id} className="adminRenters-columnContainer">
            <div className="adminRenters-columnHeader">
              <img
                className="adminRenters-columnImg"
                src={profileImg}
                alt="Profile"
              />
              <div>
                <h3 className="adminRenters-column-header">
                  {renter.name} {renter.surname}
                </h3>
                <p className="adminRenters-column-detail">Age: {renter.age}</p>
                <p className="adminRenters-column-detail">
                  Email: {renter.email}
                </p>
                {renter.phone && (
                  <p className="adminRenters-column-detail">
                    Phone: {renter.phone}
                  </p>
                )}
                {renter.license_number && (
                  <p className="adminRenters-column-detail">
                    License: {renter.license_number}
                  </p>
                )}
              </div>
            </div>
            <div className="adminRenters-actions">
              <button
                className="adminRenters-editBtn"
                onClick={() => handleEditRenter(renter)}
              >
                Edit
              </button>
              <button
                className="adminRenters-deleteBtn"
                onClick={() => handleDeleteRenter(renter.driver_id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="adminRenters-modal">
          <div className="adminRenters-modalContent">
            <div className="adminRenters-modalHeader">
              <h2>{editMode ? "Edit Renter" : "Add New Renter"}</h2>
              <button
                className="adminRenters-closeBtn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="adminRenters-formGrid">
                <div className="adminRenters-formGroup">
                  <label>First Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminRenters-formGroup">
                  <label>Last Name</label>
                  <input
                    type="text"
                    name="surname"
                    value={formData.surname}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminRenters-formGroup">
                  <label>Age</label>
                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    min="18"
                    max="100"
                  />
                </div>
                <div className="adminRenters-formGroup">
                  <label>Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminRenters-formGroup">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="adminRenters-formGroup">
                  <label>License Number</label>
                  <input
                    type="text"
                    name="license_number"
                    value={formData.license_number}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="adminRenters-formActions">
                <button
                  type="button"
                  className="adminRenters-cancelBtn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="adminRenters-submitBtn">
                  {editMode ? "Update" : "Add"} Renter
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminRentersDisplay;

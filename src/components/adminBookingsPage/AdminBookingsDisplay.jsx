"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./AdminBookingsDisplay.css";

function AdminBookingsDisplay() {
  const [bookings, setBookings] = useState([]);
  const [carsList, setCarsList] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [viewMode, setViewMode] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    booking_status: "",
    pickup_date: "",
    dropoff_date: "",
    total_price: "",
  });

  useEffect(() => {
    fetchBookings();
    fetchCarsList();
  }, []);

  const fetchCarsList = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/cars-detail");
      setCarsList(res.data || []);
      return res.data || [];
    } catch (err) {
      console.warn("Failed to fetch cars list for bookings view:", err);
      return [];
    }
  };

  // Try to fetch airport info by id using a few likely endpoints
  const fetchAirport = async (airportId) => {
    if (!airportId) return null;
    try {
      const res = await axios.get("http://localhost:3000/api/airports");
      const list = res?.data;
      if (!list) return null;
      // list may be { data: [...] } or an array directly
      const arr = Array.isArray(list) ? list : Array.isArray(list.data) ? list.data : [];
      const found = arr.find((a) => String(a.airport_id || a.id || a._id) === String(airportId));
      if (found) return found.airport_name || found.name || found.airport || null;
      return null;
    } catch (err) {
      console.warn("fetchAirport failed:", err);
      return null;
    }
  };

  const fetchBookings = async () => {
    try {
      const response = await axios.get(
        "http://localhost:3000/auth/booking/admin/get",
        {
          withCredentials: true,
        },
      );
      // Backend returns { bookings: [...] }
      setBookings(response.data.bookings || response.data);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to load bookings",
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

  const handleViewBooking = (booking) => {
    (async () => {
      // If car info missing in booking, try to enrich from carsList (fetch if needed)
      let enriched = { ...booking };
      if ((!booking.car_brand || !booking.name_model) && booking.car_id) {
        if (!carsList || carsList.length === 0) {
          await fetchCarsList();
        }
        const found = (carsList || []).find((c) => String(c.car_id) === String(booking.car_id));
        if (found) {
          enriched = { ...enriched, car_brand: found.car_brand, name_model: found.name_model };
        }
      }
      // If airport name missing but we have airport_id, try to fetch it
      if (!enriched.airport_name && enriched.airport_id) {
        const name = await fetchAirport(enriched.airport_id);
        if (name) enriched.airport_name = name;
      }
      setViewMode(true);
      setEditMode(false);
      setCurrentBooking(enriched);
      setShowModal(true);
    })();
  };

  const handleEditBooking = (booking) => {
    // Edit disabled for admin view-only mode
    Swal.fire("Not allowed", "Editing bookings is disabled in admin view-only mode.", "info");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // แปลงวันที่เป็น ISO string พร้อม timezone (เวลาไทย 17:00 = 10:00 UTC)
    const formatDateToISO = (dateStr) => {
      if (!dateStr) return null;
      // เพิ่มเวลา 17:00:00 ตาม timezone ไทย (+07:00)
      const date = new Date(dateStr + "T17:00:00+07:00");
      return date.toISOString();
    };

    const submitData = {
      booking_id: currentBooking.booking_id,
      booking_status: formData.booking_status,
      total_price: formData.total_price,
      pickup_date: formatDateToISO(formData.pickup_date),
      dropoff_date: formatDateToISO(formData.dropoff_date),
    };

    console.log("Submitting data:", submitData);

    try {
      // Backend expects booking_id in body, not URL
      await axios.put(
        "http://localhost:3000/auth/booking/edit",
        submitData,
        {
          withCredentials: true,
        },
      );
      Swal.fire("Success", "Booking updated successfully", "success");
      setShowModal(false);
      fetchBookings();
    } catch (error) {
      console.error("Error updating booking:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to update booking",
        "error",
      );
    }
  };

  const handleDeleteBooking = async (bookingId) => {
    // Delete disabled for admin view-only mode
    Swal.fire("Not allowed", "Deleting bookings is disabled in admin view-only mode.", "info");
  };

  const filteredBookings = bookings.filter((booking) => {
    const searchLower = searchTerm.toLowerCase();
    return (
      booking.booking_id?.toString().includes(searchLower) ||
      booking.booking_no?.toLowerCase().includes(searchLower) ||
      booking.user_email?.toLowerCase().includes(searchLower) ||
      booking.booking_status?.toLowerCase().includes(searchLower)
    );
  });

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getAirportName = (booking) => {
    if (!booking) return "N/A";
    return booking.airport_name || booking.airport || (booking.airport_id ? `ID: ${booking.airport_id}` : "N/A");
  };

  const getLocationString = (booking) => {
    if (!booking) return "N/A";
    const parts = [];
    if (booking.city) parts.push(booking.city);
    if (booking.country) parts.push(booking.country);
    const out = parts.join(", ");
    return out || "N/A";
  };

  const getCarById = (carId) => {
    const car = carsList.find((c) => String(c.car_id) === String(carId));
    return car ? `${car.car_brand} ${car.name_model}` : "N/A";
    console.log("CarId not found:", carId);
  }

  return (
    <div className="adminBookings-display">
      <div className="adminBookings-headerContainer">
        <h1 className="adminBookings-header">Bookings Management</h1>
        <input
          type="text"
          className="adminBookings-searchInput"
          placeholder="Search by booking ID, email, status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="adminBookings-listContainer">
        {filteredBookings.map((booking) => (
          <div
            key={booking.booking_id}
            className="adminBookings-columnContainer"
          >
            <div className="adminBookings-columnHeader">
              <div className="adminBookings-columnInfo">
                <h3 className="adminBookings-column-header">
                  Booking #{booking.booking_no || booking.booking_id}
                </h3>
                <p className="adminBookings-column-detail">
                  <strong>Customer:</strong> {booking.user_email || "N/A"}
                </p>
                <p className="adminBookings-column-detail">
                  <strong>Car:</strong> {getCarById(booking.car_id)}
                </p>
                <p className="adminBookings-column-detail">
                  <strong>Pickup:</strong> {formatDate(booking.pickup_date)}
                  {" → "}
                  <strong>Dropoff:</strong> {formatDate(booking.dropoff_date)}
                </p>
                <p className="adminBookings-column-detail">
                  <strong>Airport:</strong> {getAirportName(booking)}
                </p>
                <p
                  className={`status-${booking.booking_status?.toLowerCase()}`}
                >
                  Status: {booking.booking_status || "Pending"}
                </p>
                {booking.total_price && (
                  <p className="adminBookings-column-price">
                    Total: ฿{parseFloat(booking.total_price).toLocaleString()}
                  </p>
                )}
              </div>
            </div>
            <div className="adminBookings-actions">
              <button
                className="adminBookings-viewBtn"
                onClick={() => handleViewBooking(booking)}
              >
                View
              </button>
              {/* Edit and Delete removed to make bookings view-only in admin */}
            </div>
          </div>
        ))}

        {filteredBookings.length === 0 && (
          <div className="adminBookings-noData">
            <p>No bookings found</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && currentBooking && (
        <div className="adminBookings-modal">
          <div className="adminBookings-modalContent">
            <div className="adminBookings-modalHeader">
              <h2>{viewMode ? "Booking Details" : "Edit Booking"}</h2>
              <button
                className="adminBookings-closeBtn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            {viewMode ? (
              <div className="adminBookings-viewContent">
                <div className="adminBookings-viewSection">
                  <h3>Booking Information</h3>
                  <p>
                    <strong>Booking ID:</strong> {currentBooking.booking_id}
                  </p>
                  <p>
                    <strong>Booking No:</strong>{" "}
                    {currentBooking.booking_no || "N/A"}
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      className={`adminBookings-badge-${currentBooking.booking_status?.toLowerCase()}`}
                    >
                      {currentBooking.booking_status}
                    </span>
                  </p>
                  <p>
                    <strong>Created:</strong>{" "}
                    {formatDate(currentBooking.created_at)}
                  </p>
                </div>

                <div className="adminBookings-viewSection">
                  <h3>Customer Information</h3>
                  <p>
                    <strong>Email:</strong> {currentBooking.user_email || "N/A"}
                  </p>
                  <p>
                    <strong>User ID:</strong> {currentBooking.user_id}
                  </p>
                </div>

                <div className="adminBookings-viewSection">
                  <h3>Car Information</h3>
                  <p>
                    <strong>Car:</strong> {currentBooking.car_brand}{" "}
                    {currentBooking.name_model}
                  </p>
                  <p>
                    <strong>Car ID:</strong> {currentBooking.car_id}
                  </p>
                </div>

                <div className="adminBookings-viewSection">
                  <h3>Rental Period</h3>
                  <p>
                    <strong>Pickup Date:</strong>{" "}
                    {formatDate(currentBooking.pickup_date)}
                  </p>
                  <p>
                    <strong>Dropoff Date:</strong>{" "}
                    {formatDate(currentBooking.dropoff_date)}
                  </p>
                  <p>
                    <strong>Airport:</strong> {getAirportName(currentBooking)}
                  </p>
                  <p>
                  
                  </p>
                </div>

                {currentBooking.driver_name && (
                  <div className="adminBookings-viewSection">
                    <h3>Driver Information</h3>
                    <p>
                      <strong>Name:</strong> {currentBooking.driver_name}{" "}
                      {currentBooking.driver_surname}
                    </p>
                    <p>
                      <strong>Age:</strong> {currentBooking.driver_age}
                    </p>
                    <p>
                      <strong>Email:</strong> {currentBooking.driver_email}
                    </p>
                  </div>
                )}

                <div className="adminBookings-viewSection">
                  <h3>Payment Information</h3>
                 
                  <p>
                    <strong>Total Price:</strong> ฿
                    {parseFloat(
                      currentBooking.total_price || 0,
                    ).toLocaleString()}
                  </p>
                  <p>
                    <strong>Payment Status:</strong>{" "}
                    {currentBooking.payment_status || "Pending"}
                  </p>
                </div>

                {/* Edit button removed to keep view-only modal for admin */}
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="adminBookings-formGrid">
                  <div className="adminBookings-formGroup">
                    <label>Booking Status</label>
                    <select
                      name="booking_status"
                      value={formData.booking_status}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select Status</option>
                      <option value="Pending">Pending</option>
                      <option value="Confirmed">Confirmed</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="adminBookings-formGroup">
                    <label>Total Price (฿)</label>
                    <input
                      type="number"
                      name="total_price"
                      value={formData.total_price}
                      onChange={handleInputChange}
                      step="0.01"
                    />
                  </div>
                  <div className="adminBookings-formGroup">
                    <label>Pickup Date</label>
                    <input
                      type="date"
                      name="pickup_date"
                      value={formData.pickup_date}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="adminBookings-formGroup">
                    <label>Dropoff Date</label>
                    <input
                      type="date"
                      name="dropoff_date"
                      value={formData.dropoff_date}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                <div className="adminBookings-formActions">
                  <button
                    type="button"
                    className="adminBookings-cancelBtn"
                    onClick={() => setShowModal(false)}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="adminBookings-submitBtn">
                    Update Booking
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

export default AdminBookingsDisplay;
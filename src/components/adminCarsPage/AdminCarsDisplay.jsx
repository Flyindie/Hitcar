"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import "./AdminCarsDisplay.css";

function AdminCarsDisplay() {
  const [cars, setCars] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentCar, setCurrentCar] = useState(null);
  const [formData, setFormData] = useState({
    car_brand: "",
    name_model: "",
    car_segment: "",
    seats: "",
    baggage: "",
    door: "",
    gear: "",
    energy: "",
    price_per_day: "",
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);

  const carPlaceholder = "/img/NewProfile2.svg";

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/cars-detail");
      setCars(response.data);
    } catch (error) {
      console.error("Error fetching cars:", error);
      Swal.fire("Error", "Failed to load cars", "error");
    }
  };

  const handleInputChange = (e) => {
    if (e.target.type === "file") {
      const file = e.target.files[0];
      setSelectedFile(file);

      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviewImage(reader.result);
        };
        reader.readAsDataURL(file);
      }
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleAddCar = () => {
    setEditMode(false);
    setCurrentCar(null);
    setSelectedFile(null);
    setPreviewImage(null);
    setFormData({
      car_brand: "",
      name_model: "",
      car_segment: "",
      seats: "",
      baggage: "",
      door: "",
      gear: "",
      energy: "",
      price_per_day: "",
    });
    setShowModal(true);
  };

  const handleEditCar = (car) => {
    setEditMode(true);
    setCurrentCar(car);
    setSelectedFile(null);
    setPreviewImage(null);
    setFormData({
      car_brand: car.car_brand,
      name_model: car.name_model,
      car_segment: car.car_segment,
      seats: car.seats,
      baggage: car.baggage,
      door: car.door,
      gear: car.gear,
      energy: car.energy,
      price_per_day: car.price_per_day || "",
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const carData = { ...formData };

      if (editMode) {
        // === กรณี EDIT ===
        carData.car_id = currentCar.car_id;

        // 1. อัพเดทข้อมูลรถ
        await axios.put("http://localhost:3000/api/cars-detail/update", carData, {
          withCredentials: true,
        });

        // 2. เก็บรูปเก่าไว้ก่อน
        const oldImgPath = currentCar.img_car;

        // 3. อัพเดทข้อมูลใน state ทันที (ไม่ reload)
        setCars((prevCars) =>
          prevCars.map((car) =>
            car.car_id === currentCar.car_id
              ? { ...car, ...carData, img_car: oldImgPath }
              : car
          )
        );

        // 4. ถ้ามีรูปใหม่ให้ upload
        if (selectedFile) {
          const imageFormData = new FormData();
          imageFormData.append("file", selectedFile);
          imageFormData.append("car_id", currentCar.car_id.toString());
          imageFormData.append("car_brand", formData.car_brand);
          imageFormData.append("name_model", formData.name_model);

          const uploadResponse = await axios.post(
            "http://localhost:3000/api/cars-detail/upload",
            imageFormData,
            {
              headers: { "Content-Type": "multipart/form-data" },
              withCredentials: true,
            }
          );

          if (uploadResponse.data.img_car) {
            // ✅ เพิ่ม timestamp เพื่อบังคับโหลดภาพใหม่
            const newImgUrl = `${uploadResponse.data.img_car}?t=${Date.now()}`;

            setCars((prevCars) =>
              prevCars.map((car) =>
                car.car_id === currentCar.car_id
                  ? { ...car, img_car: newImgUrl }
                  : car
              )
            );

            setPreviewImage(`http://localhost:3000/${newImgUrl}`);
          }
        }

        Swal.fire("Success", "Car updated successfully", "success");
      } else {
        // === กรณี ADD ===
        const createResponse = await axios.post(
          "http://localhost:3000/api/cars-detail/create",
          carData,
          {
            withCredentials: true,
          }
        );

        const newCarId = createResponse.data.car_id;
        let imgPath = null;

        if (selectedFile && newCarId) {
          const imageFormData = new FormData();
          imageFormData.append("file", selectedFile);
          imageFormData.append("car_id", newCarId.toString());
          imageFormData.append("car_brand", formData.car_brand);
          imageFormData.append("name_model", formData.name_model);

          try {
            const uploadResponse = await axios.post(
              "http://localhost:3000/api/cars-detail/upload",
              imageFormData,
              {
                headers: { "Content-Type": "multipart/form-data" },
                withCredentials: true,
              }
            );

            const data = uploadResponse.data;
            imgPath =
              data.img_car ||
              data.imgPath ||
              data.path ||
              data.filePath ||
              data.file ||
              data.url ||
              data.image ||
              data.imagePath;

            if (imgPath) {
              imgPath = `${imgPath}?t=${Date.now()}`;
            }
          } catch (uploadError) {
            console.error("Error uploading image:", uploadError);
            console.error("Upload error response:", uploadError.response?.data);
          }
        }

        const newCar = {
          ...carData,
          car_id: newCarId,
          img_car: imgPath,
        };

        setCars((prevCars) => [newCar, ...prevCars]);
        Swal.fire("Success", "Car added successfully", "success");
      }

      // ปิด modal
      setShowModal(false);
      setSelectedFile(null);
      setPreviewImage(null);
    } catch (error) {
      console.error("Error saving car:", error);
      Swal.fire(
        "Error",
        error.response?.data?.message || "Failed to save car",
        "error"
      );
    }
  };

  const handleDeleteCar = async (carId) => {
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
        await axios.delete("http://localhost:3000/api/cars-detail/delete", {
          data: { car_id: carId },
          withCredentials: true,
        });

        setCars((prevCars) => prevCars.filter((car) => car.car_id !== carId));

        Swal.fire("Deleted!", "Car has been deleted.", "success");
      } catch (error) {
        console.error("Error deleting car:", error);
        Swal.fire(
          "Error",
          error.response?.data?.message || "Failed to delete car",
          "error"
        );
      }
    }
  };

  return (
    <div className="adminCars-display">
      <div className="adminCars-headerContainer">
        <h1 className="adminCars-header">Cars Management</h1>
        <button className="adminCars-addBtn" onClick={handleAddCar}>
          + Add Car
        </button>
      </div>

      <div className="adminCars-listContainer">
        {cars.map((car) => (
          <div key={car.car_id} className="adminCars-columnContainer">
            <div className="adminCars-columnHeader">
              <img
                className="adminCars-columnImg"
                src={
                  car.img_car
                    ? `http://localhost:3000/${car.img_car}`
                    : carPlaceholder
                }
                alt={car.name_model}
                onError={(e) => {
                  e.target.src = carPlaceholder;
                }}
              />
              <div>
                <h3 className="adminCars-column-header">
                  {car.car_brand} {car.name_model}
                </h3>
                <p className="adminCars-column-detail">
                  {car.seats} Seats • {car.door} Doors • {car.gear} •{" "}
                  {car.energy}
                </p>
                {car.price_per_day && (
                  <p className="adminCars-column-price">
                    ฿{car.price_per_day}/day
                  </p>
                )}
              </div>
            </div>
            <div className="adminCars-actions">
              <button
                className="adminCars-editBtn"
                onClick={() => handleEditCar(car)}
              >
                Edit
              </button>
              <button
                className="adminCars-deleteBtn"
                onClick={() => handleDeleteCar(car.car_id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="adminCars-modal">
          <div className="adminCars-modalContent">
            <div className="adminCars-modalHeader">
              <h2>{editMode ? "Edit Car" : "Add New Car"}</h2>
              <button
                className="adminCars-closeBtn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="adminCars-formGrid">
                {editMode && (
                  <div className="adminCars-formGroup">
                    <label>Car Image (Optional)</label>
                    <input
                      type="file"
                      name="file"
                      onChange={handleInputChange}
                      accept="image/*"
                    />
                    <small style={{ color: "#6B7280", fontSize: "12px" }}>
                      Leave empty to keep current image
                    </small>
                    {(previewImage || currentCar?.img_car) && (
                      <div style={{ marginTop: "10px" }}>
                        <img
                          src={
                            previewImage ||
                            `http://localhost:3000/${currentCar.img_car}`
                          }
                          alt="Preview"
                          style={{
                            maxWidth: "200px",
                            maxHeight: "150px",
                            objectFit: "contain",
                            border: "1px solid #ddd",
                            borderRadius: "8px",
                            padding: "5px",
                          }}
                        />
                      </div>
                    )}
                  </div>
                )}
                <div className="adminCars-formGroup">
                  <label>Car Brand</label>
                  <input
                    type="text"
                    name="car_brand"
                    value={formData.car_brand}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>Model Name</label>
                  <input
                    type="text"
                    name="name_model"
                    value={formData.name_model}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>Car Segment</label>
                  <input
                    type="text"
                    name="car_segment"
                    value={formData.car_segment}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>Seats</label>
                  <input
                    type="number"
                    name="seats"
                    value={formData.seats}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>Baggage</label>
                  <input
                    type="number"
                    name="baggage"
                    value={formData.baggage}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>Doors</label>
                  <input
                    type="number"
                    name="door"
                    value={formData.door}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>Gear</label>
                  <select
                    name="gear"
                    value={formData.gear}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Gear</option>
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div className="adminCars-formGroup">
                  <label>Energy Type</label>
                  <select
                    name="energy"
                    value={formData.energy}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">Select Energy Type</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                  </select>
                </div>
                <div className="adminCars-formGroup">
                  <label>Price per Day (฿)</label>
                  <input
                    type="number"
                    name="price_per_day"
                    value={formData.price_per_day}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="adminCars-formActions">
                <button
                  type="button"
                  className="adminCars-cancelBtn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="adminCars-submitBtn">
                  {editMode ? "Update" : "Add"} Car
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminCarsDisplay;

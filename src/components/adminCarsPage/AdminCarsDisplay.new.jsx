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
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  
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

  const moreIcon = "/img/symbol/threePointIcon.svg";
  const carPlaceholder = "/img/NewProfile2.svg";

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/cars-detail", {
        timeout: 5000
      });
      setCars(response.data);
    } catch (error) {
      console.error("Error fetching cars:", error);
      Swal.fire({
        icon: "error",
        title: "ไม่สามารถโหลดข้อมูลได้",
        text: "กรุณาลองใหม่อีกครั้ง",
        confirmButtonText: "ลองใหม่",
      }).then((result) => {
        if (result.isConfirmed) {
          fetchCars();
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    if (e.target.type === 'file') {
      setSelectedFile(e.target.files[0]);
    } else {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value,
      });
    }
  };

  const handleAddCar = () => {
    setEditMode(false);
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

    // แสดง loading แบบเบาๆ ไม่บล็อกการทำงาน
    Swal.fire({
      title: 'กำลังดำเนินการ...',
      didOpen: () => {
        Swal.showLoading();
      },
      allowOutsideClick: true,
      showConfirmButton: false,
      background: 'transparent',
      backdrop: 'rgba(0,0,0,0.4)'
    });

    try {
      const carData = {
        ...formData
      };
      
      if (editMode && currentCar) {
        carData.car_id = currentCar.car_id;
      }

      if (editMode) {
        const updateResponse = await axios.put(
          "http://localhost:3000/api/cars-detail/update",
          carData,
          {
            withCredentials: true,
          }
        );

        let updatedCarData = {
          ...currentCar,
          ...updateResponse.data
        };

        if (selectedFile) {
          const imageFormData = new FormData();
          imageFormData.append('file', selectedFile);
          imageFormData.append('car_id', currentCar.car_id.toString());
          imageFormData.append('car_brand', formData.car_brand);
          imageFormData.append('name_model', formData.name_model);

          const imageResponse = await axios.post(
            "http://localhost:3000/api/cars-detail/upload",
            imageFormData,
            {
              headers: {
                'Content-Type': 'multipart/form-data'
              },
              withCredentials: true,
            }
          );
          
          updatedCarData.img_car = imageResponse.data.img_car;
        }

        setCars(prevCars => 
          prevCars.map(car => 
            car.car_id === currentCar.car_id ? updatedCarData : car
          )
        );

      } else {
        const response = await axios.post(
          "http://localhost:3000/api/cars-detail/create",
          carData,
          {
            withCredentials: true,
          }
        );
        
        let newCarData = response.data;
        
        if (selectedFile && response.data.car_id) {
          const imageFormData = new FormData();
          imageFormData.append('file', selectedFile);
          imageFormData.append('car_id', response.data.car_id.toString());
          imageFormData.append('car_brand', formData.car_brand);
          imageFormData.append('name_model', formData.name_model);

          setCars(prevCars => [...prevCars, newCarData]);

          const imageResponse = await axios.post(
            "http://localhost:3000/api/cars-detail/upload",
            imageFormData,
            {
              headers: {
                'Content-Type': 'multipart/form-data'
              },
              withCredentials: true,
            }
          );

          setCars(prevCars => prevCars.map(car => 
            car.car_id === response.data.car_id 
              ? { ...car, img_car: imageResponse.data.img_car }
              : car
          ));
        } else {
          setCars(prevCars => [...prevCars, newCarData]);
        }
      }

      setShowModal(false);
      setSelectedFile(null);

      await Swal.fire({
        icon: 'success',
        title: 'สำเร็จ!',
        text: editMode ? 'อัพเดทข้อมูลรถเรียบร้อย' : 'เพิ่มรถใหม่เรียบร้อย',
        timer: 1500
      });
    } catch (error) {
      console.error("Error saving car:", error);
      await Swal.fire({
        icon: 'error',
        title: 'เกิดข้อผิดพลาด!',
        text: error.response?.data?.message || "ไม่สามารถบันทึกข้อมูลได้",
      });
    }
  };

  const handleDeleteCar = async (carId) => {
    const result = await Swal.fire({
      title: "ยืนยันการลบ?",
      text: "คุณไม่สามารถกู้คืนข้อมูลได้หลังจากลบ!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "ใช่, ลบเลย!",
      cancelButtonText: "ยกเลิก"
    });

    if (result.isConfirmed) {
      try {
        await axios.delete("http://localhost:3000/api/cars-detail/delete", {
          data: { car_id: carId },
          withCredentials: true,
        });
        setCars(prevCars => prevCars.filter(car => car.car_id !== carId));
        Swal.fire("สำเร็จ!", "ลบข้อมูลรถเรียบร้อยแล้ว", "success");
      } catch (error) {
        console.error("Error deleting car:", error);
        Swal.fire(
          "ผิดพลาด",
          error.response?.data?.message || "ไม่สามารถลบข้อมูลได้",
          "error",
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

      <div className="adminCars-content">
        {isLoading ? (
          <div className="adminCars-loading">
            <div className="loading-spinner"></div>
            <p>กำลังโหลดข้อมูล...</p>
          </div>
        ) : cars.length === 0 ? (
          <div className="adminCars-empty">
            <p>ไม่พบข้อมูลรถ</p>
          </div>
        ) : (
          <div className="adminCars-listContainer">
            {cars.map((car, index) => (
              <div key={`car-${car.car_id || index}`} className="adminCars-columnContainer">
                <div className="adminCars-columnHeader">
                  <img
                    className="adminCars-columnImg"
                    src={car.img_car ? `http://localhost:3000/${car.img_car}` : carPlaceholder}
                    alt={car.name_model}
                  />
                  <div>
                    <h3 className="adminCars-column-header">
                      {car.car_brand} {car.name_model}
                    </h3>
                    <p className="adminCars-column-detail">
                      {car.seats} Seats • {car.door} Doors • {car.gear} • {car.energy}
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
        )}
      </div>

      {showModal && (
        <div className="adminCars-modal">
          <div className="adminCars-modalContent">
            <div className="adminCars-modalHeader">
              <h2>{editMode ? "แก้ไขข้อมูลรถ" : "เพิ่มรถใหม่"}</h2>
              <button
                className="adminCars-closeBtn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="adminCars-formGrid">
                <div className="adminCars-formGroup">
                  <label>รูปภาพรถ</label>
                  <input
                    type="file"
                    name="file"
                    onChange={handleInputChange}
                    accept="image/*"
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>ยี่ห้อรถ</label>
                  <input
                    type="text"
                    name="car_brand"
                    value={formData.car_brand}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>รุ่นรถ</label>
                  <input
                    type="text"
                    name="name_model"
                    value={formData.name_model}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>ประเภทรถ</label>
                  <input
                    type="text"
                    name="car_segment"
                    value={formData.car_segment}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>จำนวนที่นั่ง</label>
                  <input
                    type="number"
                    name="seats"
                    value={formData.seats}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>จำนวนกระเป๋า</label>
                  <input
                    type="number"
                    name="baggage"
                    value={formData.baggage}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>จำนวนประตู</label>
                  <input
                    type="number"
                    name="door"
                    value={formData.door}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="adminCars-formGroup">
                  <label>ระบบเกียร์</label>
                  <select
                    name="gear"
                    value={formData.gear}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">เลือกระบบเกียร์</option>
                    <option value="Automatic">อัตโนมัติ</option>
                    <option value="Manual">ธรรมดา</option>
                  </select>
                </div>
                <div className="adminCars-formGroup">
                  <label>ประเภทเชื้อเพลิง</label>
                  <select
                    name="energy"
                    value={formData.energy}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="">เลือกประเภทเชื้อเพลิง</option>
                    <option value="Petrol">เบนซิน</option>
                    <option value="Diesel">ดีเซล</option>
                    <option value="Electric">ไฟฟ้า</option>
                    <option value="Hybrid">ไฮบริด</option>
                  </select>
                </div>
                <div className="adminCars-formGroup">
                  <label>ราคาต่อวัน (฿)</label>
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
                  ยกเลิก
                </button>
                <button type="submit" className="adminCars-submitBtn">
                  {editMode ? "บันทึกการแก้ไข" : "เพิ่มรถ"}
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
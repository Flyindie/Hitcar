import { useEffect, useState, useContext } from 'react'
import './CarDetail.CSS'
import Footer from '../Footer'
import { Link, useLocation, useNavigate } from 'react-router'
import BookingDetails from '../andyComponents2/BookingDetails'
import PriceDetails from '../andyComponents2/PriceCarDetail'
import Swal from 'sweetalert2'
import axios from 'axios'
import { ProviderContext } from '../../main'

import AOS from "aos";
import "aos/dist/aos.css";

function CarDetail() {
    const location = useLocation()
    const { car, locate } = location.state || {}
    const navigate = useNavigate()
    const [CarDetailData, setCarDetailData] = useState({name:'',surname:'',age:0,email:'',phone:'',flight_number:""})
    
    const condition = '/img/symbol/condition.svg'
    const carImg = '/img/cars/car pic2.svg'
    const disabled = '/img/symbol/disabled.svg'
    const bag = '/img/symbol/bag.svg'
    const carDor = '/img/symbol/car-dor.svg'
    const autoM = '/img/symbol/Automatic.svg'

    const positionImg = '/img/symbol/position.svg'
    const clockImg = '/img/symbol/clock.svg'
    const goldTriIcon = '/img/symbol/goldTriangle.svg'


    if (car === undefined) return (
        <div>Not Found</div>
    )

    const convertDateFormat = (dateStr) => {
        if (!dateStr) return '';

        try {
            // แปลง "Mon, Oct 27" เป็น Date object
            const currentYear = new Date().getFullYear();
            const date = new Date(`${dateStr}, ${currentYear}`);

            // Format เป็น "October 27, 2025"
            const options = { month: 'long', day: 'numeric', year: 'numeric' };
            return date.toLocaleDateString('en-US', options);
        } catch (error) {
            return dateStr; // คืนค่าเดิมถ้า convert ไม่ได้
        }
    };

      const calculateDaysFromShortDate = (dateLeft, dateRight) => {
    // แปลง "Mon, Oct 27" เป็น "October 27, 2025"
    const currentYear = new Date().getFullYear();
    const start = new Date(`${dateLeft}, ${currentYear}`);
    const end = new Date(`${dateRight}, ${currentYear}`);

    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
  };

    // ใช้งาน
    const validateCarDetailData = () => {
        const { name, surname, age, email, phone, flight_number } = CarDetailData;
        if (!name || !surname || !age || !email || !phone) {
            Swal.fire({
                title: 'กรุณากรอกข้อมูลให้ครบถ้วน',
                text: 'โปรดกรอกชื่อ, นามสกุล, อายุ, อีเมล, เบอร์โทรศัพท์',
                icon: 'warning'
            });
            return false;
        }
        if (!/^\d+$/.test(age) || age < 18) {
            Swal.fire({
                title: 'อายุไม่ถูกต้อง',
                text: 'อายุผู้ขับต้องเป็นตัวเลขและมากกว่า 18 ปี',
                icon: 'warning'
            });
            return false;
        }
        if (!/^\S+@\S+\.\S+$/.test(email)) {
            Swal.fire({
                title: 'อีเมลไม่ถูกต้อง',
                text: 'โปรดกรอกอีเมลที่ถูกต้อง',
                icon: 'warning'
            });
            return false;
        }
        if (!/^\d{9,}$/.test(phone)) {
            Swal.fire({
                title: 'เบอร์โทรศัพท์ไม่ถูกต้อง',
                text: 'โปรดกรอกเบอร์โทรศัพท์ที่ถูกต้อง (อย่างน้อย 9 หลัก)',
                icon: 'warning'
            });
            return false;
        }
        return true;
    }

    // Helper: Convert 'Wed, Oct 29' to ISO string '2025-10-29T00:00:00.000Z'
    const toISODate = (dateStr) => {
        if (!dateStr) return '';
        try {
            const currentYear = new Date().getFullYear();
            const date = new Date(`${dateStr}, ${currentYear}`);
            return date.toISOString();
        } catch (err) {
            return '';
        }
    }

    // Helper: Convert short date like 'Mon, Oct 27' to 'YYYY-MM-DD' (date-only)
    const toISODateOnly = (dateStr) => {
        if (!dateStr) return '';
        try {
            const currentYear = new Date().getFullYear();
            const date = new Date(`${dateStr}, ${currentYear}`);
            // produce yyyy-mm-dd
            const y = date.getFullYear();
            const m = String(date.getMonth() + 1).padStart(2, '0');
            const d = String(date.getDate()).padStart(2, '0');
            return `${y}-${m}-${d}`;
        } catch (err) {
            return '';
        }
    }

    const gotoSelectedPayments = async () => {
        // Check if user is logged in first
        try {
            const res = await axios.get('http://localhost:3000/auth/users', { withCredentials: true });
            if (!res.data || !res.data.login) {
                Swal.fire({
                    title: 'กรุณาเข้าสู่ระบบ',
                    text: 'คุณต้องเข้าสู่ระบบก่อนทำการจองรถ',
                    icon: 'warning',
                    showCancelButton: true,
                    confirmButtonText: 'เข้าสู่ระบบ',
                    cancelButtonText: 'ยกเลิก'
                }).then((result) => {
                    if (result.isConfirmed) {
                        // Go to login page or trigger login modal
                        navigate('/', { replace: true }); // Navigate to home where login is available
                    }
                });
                return;
            }
        } catch (err) {
            console.error('Error checking login status:', err);
            Swal.fire({
                title: 'เกิดข้อผิดพลาด',
                text: 'ไม่สามารถตรวจสอบสถานะการเข้าสู่ระบบได้ กรุณาลองใหม่อีกครั้ง',
                icon: 'error'
            });
            return;
        }

        if (!validateCarDetailData()) return;
        // เตรียม payload ตาม API
            // Build payload to match Postman example (flat fields)
            
            const payload = {
                car_id: car.car_id,
                booking_status: 'awaiting payment',
                airport_id: locate.location.airport_id ?? locate.location.pickup_airport_id ?? null,
                pickup_date: toISODateOnly(locate.location.dateLeft),
                dropoff_date: toISODateOnly(locate.location.dateRight),
                total_day: calculateDaysFromShortDate(convertDateFormat(locate.location.dateLeft), convertDateFormat(locate.location.dateRight)),
                name: CarDetailData.name,
                surname: CarDetailData.surname,
                age: CarDetailData.age,
                email: CarDetailData.email,
                phone: CarDetailData.phone,
                flight_number: CarDetailData.flight_number,
                total_price: parseFloat(car.price_per_day) * calculateDaysFromShortDate(convertDateFormat(locate.location.dateLeft), convertDateFormat(locate.location.dateRight))
            }
        try {
            const res = await axios.post('http://localhost:3000/auth/booking/create', payload, { withCredentials: true })
            if (res.status === 201 || res.status === 200) {
                Swal.fire({
                    title: 'จองรถสำเร็จ',
                    text: 'คุณต้องการชำระเงินภายหลังหรือไม่?',
                    icon: 'success',
                    showCancelButton: true,
                    confirmButtonColor: '#3085d6',
                    cancelButtonColor: '#d33',
                    confirmButtonText: 'ชำระเงินตอนนี้',
                    cancelButtonText: 'ชำระภายหลัง'
                }).then((result) => {
                    if (result.isConfirmed) {
                        // ถ้าเลือกชำระเงินตอนนี้
                        navigate('/payments', {
                            state: {
                                price: payload.total_price,
                                carDetail: CarDetailData,
                                bookingIdLocate: res.data.booking.booking_id,
                                car:car,
                                locate:locate,
                                isFormBooking:false
                            }
                        });
                    } else {
                        // ถ้าเลือกชำระภายหลัง
                        navigate('/my-booking', { replace: true });
                    }
                });
            } else {
                Swal.fire({
                    title: 'เกิดข้อผิดพลาด',
                    text: 'ไม่สามารถจองรถได้ กรุณาลองใหม่',
                    icon: 'error'
                });
            }
        } catch (err) {
            Swal.fire({
                title: 'เกิดข้อผิดพลาด',
                text: 'ไม่สามารถจองรถได้ กรุณาลองใหม่',
                icon: 'error'
            });
        }
    }

    return (
        <div>
            <div className='car-container-page'>
                <div className="grid-left" data-aos="flip-left" data-aos-once="true">
                    <div className='box-bt'>
                        <h1 className='CarDetail'>Car Details</h1>
                        <div className='CarDetail-container'>
                            <div className='carHeader'>
                                <div className='carType'>
                                    <p>{car.car_segment}</p>
                                </div>
                                <p className='carName'>{car.car_brand} {car.name_model} </p>
                                <img src={condition} />
                            </div>
                            <div className='carInfo'>
                                <img className='CarDetail-img' src={`http://localhost:3000/${car.img_car}`} />
                                <div className='carInfo-detail'>
                                    <img src={disabled} />
                                    <span>{car.seats}</span>
                                </div>
                                <div className='carInfo-detail'>
                                    <img src={bag} />
                                    <span>{car.baggage}</span>
                                </div>
                                <div className='carInfo-detail'>
                                    <img src={carDor} />
                                    <span>{car.door}</span>
                                </div>
                                <div className='carInfo-detail'>
                                    <img src={autoM} />
                                    <span>{car.gear}</span>
                                </div>
                                <div className='carInfo-detail'>
                                    <img src={'/img/ff.svg'} />
                                    <span>{car.energy}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div className='Pickup-Dropoff box-bt'>
                        <h1 className='Pickup-header'>Pick-up & drop-off</h1>
                        <div className='Pickup-container'>
                            <img src={positionImg} />
                            <div>
                                <span>Getting there</span>
                                <p>Near the airport, free shuttle bus</p>
                            </div>
                        </div>
                        <div className='Pickup-container'>
                            <img src={clockImg} />
                            <div>
                                <span>Business hours</span>
                                <p>{locate.location.business_hour}</p>
                            </div>
                        </div>
                    </div>
                    <div className="car-details box-bt">
                        <h1>Driver details</h1>

                        <div className="box-pr">
                            <div className="name-input">
                                <div className="input-box">
                                    <label htmlFor="">Given names (standard Latin alphabet)</label>
                                    <div className="border-box">
                                        <input
                                          value={CarDetailData.name}
                                          onChange={e => setCarDetailData({ ...CarDetailData, name: e.target.value })}
                                          type="text"
                                          placeholder='E.g. Thaporn'
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="name-input">
                                <div className="input-box">
                                    <label htmlFor="">Surname (standard Latin alphabet)</label>
                                    <div className="border-box">
                                        <input
                                          value={CarDetailData.surname}
                                          onChange={e => setCarDetailData({ ...CarDetailData, surname: e.target.value })}
                                          type="text"
                                          placeholder='Latin letters only, e.g. Phaetbandit'
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="box-pr">
                            <div className="name-input">
                                <div className="input-box">

                                    <div className="border-box">
                                        <input
                                          value={CarDetailData.age}
                                          onChange={e => setCarDetailData({ ...CarDetailData, age: e.target.value })}
                                          type="number"
                                          placeholder='E.g. 25'
                                        />
                                    </div>
                                    <div className="det">
                                        <span>Driver’s Age</span>
                                        <img src="/img/g.svg" alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="name-input">
                                <div className="input-box">

                                    <div className="border-box">
                                        <input
                                          value={CarDetailData.email}
                                          onChange={e => setCarDetailData({ ...CarDetailData, email: e.target.value })}
                                          type="email"
                                          placeholder='Email'
                                        />
                                    </div>
                                    <div className="det">
                                        <span className='t-color'>Rental voucher will be sent to this email</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="box-pr">
                            <div className="name-input">
                                <div className="input-box">
                                    <label htmlFor="">Mobile phone number</label>
                                    <div className="border-box">
                                        <input
                                          value={CarDetailData.phone}
                                          onChange={e => setCarDetailData({ ...CarDetailData, phone: e.target.value })}
                                          type="text"
                                          placeholder='E.g. 0812345678'
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="name-input">
                                <div className="input-box">

                                    <div className="border-box">
                                        <input
                                          value={CarDetailData.flight_number}
                                          onChange={e => setCarDetailData({ ...CarDetailData, flight_number: e.target.value })}
                                          type="text"
                                          placeholder='Flight number'
                                        />
                                    </div>
                                </div>
                                
                            </div>
                        </div>
                        <div className='car-details-right'>
                            <div className='car-details-title-container'>
                                <div className='car-details-graytitle'>
                                    <img src={condition} alt="" />
                                    <p className='t-color'>If you have a connecting flight, please providethe details of your final flight segment</p>
                                </div>
                                <div className='car-details-goldtitle'>
                                    <span>If your flight is delayed, your car will be held until 12:00 on the day of pick-up</span>
                                    <img src={goldTriIcon} alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='Privacy'>
                        <div className='Privacy-container'>
                            <p>By proceeding, I acknowledge that I have read and agree to HitCar.com's<a href=''>Terms and Conditions</a> and <a href=''>Privacy Statement.</a></p>
                            <p className='Privacy-Middle-Paragraft'>Frequent traveler and contact information are saved for more convenient booking next time. You can edit or delete this<br /> information anytime by going to "Account" &gt; "Travelers & Contacts" &gt; "Frequent traveler info" and "Contact info".</p>
                            <button onClick={gotoSelectedPayments}>
                                Book Now
                            </button>
                        </div>
                    </div>
                </div>
                <div className="container-right"  data-aos="fade-left" data-aos-once="true">
                    <div className="card">
                        <div className="location-section">
                            <div className="location-icon"></div>
                            <div className="location-title">Pick-up</div>
                            <div className="location-time">{locate.location.timeLeft}, {convertDateFormat(locate.location.dateLeft)}</div>
                            <div className="location-place">{locate.location.country}</div>
                        </div>

                        <div className="location-section end">
                            <div className="location-icon end"></div>
                            <div className="location-title">Drop-off</div>
                            <div className="location-time">{locate.location.timeRight}, {convertDateFormat(locate.location.dateRight)}</div>
                            <div className="location-place">{locate.location.country}</div>
                        </div>

                        <a href="#" className="change-link">
                            <img src="/img/symbol/goldPen.svg" alt="" />
                            Change cars
                        </a>
                    </div>
                    <PriceDetails price={car.price_per_day} datePickUp={convertDateFormat(locate.location.dateLeft)} dateDropOff={convertDateFormat(locate.location.dateRight)} />
                </div>

            </div>
            <div style={{ paddingInline: "100px" }}>
                <Footer />
            </div>
        </div>
    )
}

export default CarDetail
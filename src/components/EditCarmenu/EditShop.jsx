import React, { useEffect, useState, useContext } from 'react'

import Filter from '../Filter'
import Segment from './Segment.jsx'
import Navbar from '../Navbar'
import { useLocation, useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import axios from 'axios'
import useFilter from '../../hooks/useFilter'
import { ProviderContext } from '../../main.jsx'
import EditMenu from './EditMenu.jsx'

const EditShop = () => {

    const navigate = useNavigate()
    const location = useLocation()
    const { country, dateLeft, timeLeft, dateRight, timeRight, pratest, age, business_hour } = location.state || {}
    const [cars, setCars] = useState([])
    const [locate,setLocate] = useState({location:{
        country:country,
        dateLeft:dateLeft,
        timeLeft:timeLeft,
        dateRight:dateRight,
        timeRight:timeRight,
        pratest:pratest,
        age:age,
        business_hour:business_hour
    }})
    const {editShow} = useContext(ProviderContext)

    
    // ✅ State สำหรับเก็บ filter แต่ละประเภท
    const [selectedSegment, setSelectedSegment] = useState("All models")
    const [selectedSeats, setSelectedSeats] = useState(null) // null = ไม่กรอง
    const [selectedEnergy, setSelectedEnergy] = useState(null)
    const [selectedPriceRange, setSelectedPriceRange] = useState(null)

    const navigateToHome = () => {
        navigate('/')
    }

    useEffect(() => {
        const getAllCar = async () => {
            const res = await axios.get('http://localhost:3000/api/cars-detail')
            const data = res.data
            setCars(data)
        }
        getAllCar()
    }, [])

    const {
        filteredItems: filteredSegment,
        setFilterFn
    } = useFilter(cars, []);

    // ✅ รวม filter ทั้งหมดเป็น function เดียว
    useEffect(() => {
        const combinedFilter = (car) => {
            // กรอง Segment
            if (selectedSegment !== "All models") {
                if (!car.car_segment.toLowerCase().includes(selectedSegment.toLowerCase())) {
                    return false;
                }
            }

            // กรอง Seats
            if (selectedSeats !== null) {
                if (selectedSeats === "6-7") {
                    if (car.seats < 6 || car.seats > 7) return false;
                } else if (selectedSeats === "4-5") {
                    if (car.seats < 4 || car.seats > 5) return false;
                } else if (selectedSeats === "8+") {
                    if (car.seats < 8) return false;
                } else if (selectedSeats === "<4") {
                    if (car.seats >= 4) return false;
                }
            }

            // กรอง Energy
            if (selectedEnergy !== null) {
                if (!car.energy.toLowerCase().includes(selectedEnergy.toLowerCase())) {
                    return false;
                }
            }

            // กรอง Price
            if (selectedPriceRange !== null) {
                const price = parseFloat(car.price_per_day);
                if (selectedPriceRange === "<1200" && price >= 1200) return false;
                if (selectedPriceRange === "1200-1400" && (price < 1200 || price >= 1400)) return false;
                if (selectedPriceRange === "1401-1600" && (price < 1401 || price >= 1600)) return false;
                if (selectedPriceRange === "1601-1800" && (price < 1601 || price >= 1800)) return false;
                if (selectedPriceRange === ">1800" && price <= 1800) return false;
            }

            return true;
        };

        // ถ้าไม่มี filter ใดๆ เลย ให้แสดงทั้งหมด
        if (selectedSegment === "All models" && 
            selectedSeats === null && 
            selectedEnergy === null && 
            selectedPriceRange === null) {
            setFilterFn(null);
        } else {
            setFilterFn(() => combinedFilter);
        }
    }, [selectedSegment, selectedSeats, selectedEnergy, selectedPriceRange, setFilterFn]);
    //{editShow && <div className='editMenu-ref'><EditMenu/></div>}
    return (
        <>
            <Navbar />
            <div className='shop-container editMenu-ref'>
                {editShow && <EditMenu/>}
                <div className='shop-hero-image'>
                    <img className='shop-title-image' src="/img/title-car.svg" alt="" />
                </div>
                <div className="shop-search-section">
                    <div className="shop-search-wrapper"  data-aos="fade-left" data-aos-duration="300" data-aos-easing="ease-out" data-aos-once="true">
                        <div className="shop-search-form">
                            <div className='shop-pickup-location'>
                                <div className='shop-field-label'>
                                    <img className='shop-icon' src="/img/car-ico.svg" alt="" />
                                    Pick-up Location
                                </div>
                                <button className="shop-location-select">
                                    <span>{country}</span>
                                </button>
                            </div>

                            <div className="shop-datetime-field shop-pickup-time">
                                <div className='shop-field-label'>
                                    <img className='shop-icon' src="/img/date.svg" alt="" />
                                    Pick-up Time
                                </div>
                                <div className='shop-datetime-value'>
                                    <span>{dateLeft}<span className='shop-time-separator'>|</span> {timeLeft}</span>
                                </div>
                            </div>

                            <div className="shop-datetime-field shop-dropoff-time">
                                <div className='shop-field-label'>
                                    <img className='shop-icon' src="/img/date.svg" alt="" />
                                    Drop-off Time
                                </div>
                                <div className='shop-datetime-value'>
                                    <span>{dateRight} <span className='shop-time-separator'>|</span>{timeRight}</span>
                                </div>
                            </div>

                            <div className="shop-search-button-wrapper" onClick={navigateToHome}>
                                <button className='shop-search-button'>
                                    <ArrowLeft size={20} />
                                    <span>Back</span>
                                </button>
                            </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", color: "white", gap: "100px" }}>
                            <div className="driver-info-section" style={{ justifyContent: "flex-start", gap: "30px" }}>
                                <div className='country-selector-wrapper' >
                                    <span style={{ color: "white" }}>Driver's license issuing country/region</span>
                                    <img className='one' src="/img/a.svg" alt="" />
                                </div>
                                <div className='country-selector-wrapper' >
                                    <div style={{ cursor: "pointer", userSelect: "none" }}>
                                        <span>{pratest}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="driver-info-section" style={{ gap: "30px" }}>
                                <div>
                                    <span>Driver's Age</span>
                                </div>
                                <div style={{ position: "relative" }}>
                                    <div>
                                        <span>{age}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="list-search">
                        <div className="list-car-filter">
                            <div className="car-container">
                                <Filter 
                                    selectedSeats={selectedSeats}
                                    setSelectedSeats={setSelectedSeats}
                                    selectedEnergy={selectedEnergy}
                                    setSelectedEnergy={setSelectedEnergy}
                                    selectedPriceRange={selectedPriceRange}
                                    setSelectedPriceRange={setSelectedPriceRange}
                                    filteredSegment={filteredSegment} 
                                />
                                <Segment 
                                    selectedSegment={selectedSegment}
                                    setSelectedSegment={setSelectedSegment}
                                    filteredSegment={filteredSegment}
                                    locate={locate}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default EditShop
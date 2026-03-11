import React, { createContext, use, useContext, useEffect, useRef, useState } from 'react'
import './HomePage.css'

import BrandService from './BrandService.jsx'
import { Link, useNavigate } from "react-router";
import Calendars from './Calendar/Calendar.jsx';
import { Search } from 'lucide-react';
import useFilter from '../hooks/useFilter.jsx';
import SingIn from './authen/SingIn.jsx';
import { ProviderContext } from '../main.jsx';
import axios from 'axios';


const HomePage = () => {

  const [isTimeDropdownRightOpen, setIsTimeDropdownRightOpen] = useState(false);
  const [isTimeDropdownLeftOpen, setIsTimeDropdownLeftOpen] = useState(false);
  const [isPickupCalendarOpen, setIsPickupCalendarOpen] = useState(false);
  const [isDropoffCalendarOpen, setIsDropoffCalendarOpen] = useState(false);
  const [isLocationDropdownOpen, setIsLocationDropdownOpen] = useState(false);
  const [openAge, setOpenAge] = useState(false)
  const [selectedAge, setSelectedAge] = useState(0)
  const [selectedC, setSelectedC] = useState("Thailand")
  const [openList, setOpenList] = useState(false)

  const [selectedLocation, setSelectedLocation] = useState({});

  const timeDropdownRightRef = useRef(null);
  const timeDropdownLeftRef = useRef(null);
  const locationDropdownRef = useRef(null);

  const [selectedPickupTime, setSelectedPickupTime] = useState('00:00');
  const [selectedDropoffTime, setSelectedDropoffTime] = useState('00:00');
  const [dropdownIconRotationLeft, setDropdownIconRotationLeft] = useState('0deg');
  const [dropdownIconRotationRight, setDropdownIconRotationRight] = useState('0deg');
  const [dropdownRotateAge, setDropdownRotateAge] = useState('0deg')
  const [listRotate, setListRotatet] = useState('0deg')
  const [pickupDate, setPickupDate] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');
  const [airport, setAirport] = useState([])

  const navigate = useNavigate();
  const { checkLogin, setCheckLogin, openSignIn, setOpenSignIn } = useContext(ProviderContext)

  useEffect(() => {
    const handleClickOutside = (event) => { 

      if (!locationDropdownRef.current.contains(event.target)) {
        setIsLocationDropdownOpen(false);
      }

      if (!timeDropdownRightRef.current.contains(event.target)) {
        setIsTimeDropdownRightOpen(false);
        setDropdownIconRotationRight('0deg');
      }

      if (!timeDropdownLeftRef.current.contains(event.target)) {
        setIsTimeDropdownLeftOpen(false);
        setDropdownIconRotationLeft('0deg');
      }
    };


    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    (async () => {
      const airports = axios.get('http://localhost:3000/api/airports')
      const data = (await airports).data

      setAirport(data)
    })()
  }, [])

  const GetAirport = (props) => {
    const {airportSelected} = props
    console.log("airportSelected => ", airportSelected);
    const a = airport.filter((item, index) => item.region === airportSelected)
    console.log("a => ", a);
    return (
      <>


        <div >
          <p className='location-dropdown-header'>{airportSelected}</p>
          <div className="location-grid">
            {a.map((item, index) => {
              return (
                <div key={index} className='location-item' onClick={() => handleLocationSelect(item)}>
                  <p>{item.airport_name}</p>
                  <p>{item.city} {item.states} {item.country}</p>
                </div>
              )
            })}
          </div>
        </div>


      </>
    )
  }

  const locationOptions = [
    { naem: "Los Angeles International Airport (LAX)", subName: "Los Angeles, California, United States" },
    { naem: "San Francisco International Airport (SFO)", subName: "Los Angeles, California, United States" },
    { naem: "Orlando International Airport (MCO)", subName: "Los Angeles, California, United States" },
    { naem: "Orlando International Airport (MCO)", subName: "Los Angeles, California, United States" },
  ];



  const countryList = [
    { img: "/img/country/af.svg", name: "Afghanistan" },
    { img: "/img/country/al.svg", name: "Albania" },
    { img: "/img/country/th.svg", name: "Thailand" },
  ];

  const { query, setQuery, filteredItems } = useFilter(countryList);

  useEffect(() => {
    const date = new Date();
    const formatted = date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });

    setSelectedLocation({
      name: airport.length > 0 ? airport[0].airport_name : "Select Location",
      business_hour: airport.length > 0 ? airport[0].business_hour : ""
    });
    setPickupDate(formatted);
    setDropoffDate(formatted);
  }, []); 

  const timeSlots = [];
  for (let hour = 0; hour < 24; hour++) {
    for (let min = 0; min < 60; min += 30) {
      const hh = hour.toString().padStart(2, "0");
      const mm = min.toString().padStart(2, "0");
      timeSlots.push(`${hh}:${mm}`);
    }
  }




  const handlePickupTimeSelect = (time) => {
    setSelectedPickupTime(time);
    setDropdownIconRotationLeft('0deg');
    setIsTimeDropdownLeftOpen(false);
  };

  const handleDropoffTimeSelect = (time) => {
    setSelectedDropoffTime(time);
    setDropdownIconRotationRight('0deg');
    setIsTimeDropdownRightOpen(false);
  };

  const togglePickupTimeDropdown = () => {
    setIsTimeDropdownLeftOpen((prev) => !prev);
    if (!isTimeDropdownLeftOpen) {
      setDropdownIconRotationLeft('180deg');
    } else {
      setDropdownIconRotationLeft('0deg');
    }
  };

  const toggleDropoffTimeDropdown = () => {
    setIsTimeDropdownRightOpen((prev) => !prev);
    if (!isTimeDropdownRightOpen) {
      setDropdownIconRotationRight('180deg');
    } else {
      setDropdownIconRotationRight('0deg');
    }
  };

  const handleLocationSelect = (item) => {
    setSelectedLocation({airport_id:item.airport_id, name: item.airport_name, business_hour: item.business_hour });
    setIsLocationDropdownOpen(false);
  };

  const openCountryList = () => {
    setOpenList((prev) => !prev)
    if (!openList) {
      setListRotatet('180deg')
    } else {
      setListRotatet('0deg')
    }
  }

  const navigateToShop = () => {
    navigate("/shop", {
      state: {
        country: selectedLocation.name,
        dateLeft: pickupDate,
        timeLeft: selectedPickupTime,
        dateRight: dropoffDate,
        timeRight: selectedDropoffTime,
        pratest: selectedC,
        age: selectedAge,
        business_hour:selectedLocation.business_hour,
        airport_id:selectedLocation.airport_id
      },
    });
  };

  return (
    <div className="con">

      <div className='home-page'>

        <video
          autoPlay
          loop
          muted
          playsInline
          className="background-video"
        >
          <source src="/videos/carv.mp4" type="video/mp4" />

        </video>

        <div className='hero-content-wrapper'>
          <div className="car-rental-title" data-aos="fade-up">
            <p className='main-title'>Car Rentals</p>
            <p className='subtitle'>Services</p>
          </div>
          <div className="search-form-card" data-aos="fade-up">
            <h1>Find your rental now</h1>
            <div className='input-box' ref={locationDropdownRef} style={{ border: ' 1px solid rgba(255, 255, 255, 0.4)' }}>
              <div className='input-label-text' onClick={() => setIsLocationDropdownOpen((prev) => !prev)}>
                <img className='input-icon' src="/img/car-ico.svg" alt="" />
                Pick-up Location
              </div>
              <button className="transparent-select" onClick={() => setIsLocationDropdownOpen((prev) => !prev)}>
                <span className={`${selectedLocation.name}`}>{selectedLocation.name}</span>
              </button>
              {isLocationDropdownOpen && (
                <div className='location-dropdown'>
                  <GetAirport airportSelected={"North America"} />
                  <GetAirport airportSelected={"Asia"} />
                  <GetAirport airportSelected={"Europe"} />
                  <GetAirport airportSelected={"Oceania"} />
                </div>
              )}
            </div>



            <div className="time-selection-row">
              {/* Pick-up Time */}
              <div className="input-box time-input-box">
                <div className='input-label-text'>
                  <img className='input-icon' src="/img/date.svg" alt="" />
                  Pick-up Time
                </div>
                <div className='date-picker-wrapper' ref={timeDropdownLeftRef} style={{ position: 'relative' }}>
                  <span>
                    <span
                      data-calendar-toggle="true"
                      style={{ cursor: "pointer", userSelect: "none" }}
                      onClick={() => setIsPickupCalendarOpen(!isPickupCalendarOpen)}
                    >
                      {pickupDate}
                    </span>
                    <span className='text-divider'>|</span>
                    <span onClick={togglePickupTimeDropdown} style={{ cursor: "pointer" }}>
                      {selectedPickupTime}
                    </span>
                  </span>

                  <Calendars
                    setDateToday={setPickupDate}
                    open={isPickupCalendarOpen}
                    setIsOpen={setIsPickupCalendarOpen}
                  />

                  <img
                    style={{ rotate: dropdownIconRotationLeft }}
                    onClick={togglePickupTimeDropdown}
                    className='dropdown-icon'
                    src="/img/dropdown.svg"
                    alt=""
                  />

                  {isTimeDropdownLeftOpen && ( 
                    <div className="time-dropdown-list">
                      {timeSlots.map((time, index) => (
                        <p key={index} onClick={() => handlePickupTimeSelect(time)}>{time}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Drop-off Time */}
              <div className="input-box time-input-box">
                <div className='input-label-text'>
                  <img className='input-icon' src="/img/date.svg" alt="" />
                  Drop-off Time
                </div>
                <div className='date-picker-wrapper' ref={timeDropdownRightRef} style={{ position: 'relative' }}>
                  <span>
                    <span
                      data-calendar-toggle="true"
                      style={{ cursor: "pointer", userSelect: "none" }}
                      onClick={() => setIsDropoffCalendarOpen((prev) => !prev)}
                    >
                      {dropoffDate}
                    </span>
                    <span className='text-divider'>|</span>
                    <span onClick={toggleDropoffTimeDropdown} style={{ cursor: "pointer" }}>
                      {selectedDropoffTime}
                    </span>
                  </span>
                  <Calendars
                    setDateToday={setDropoffDate}
                    open={isDropoffCalendarOpen}
                    setIsOpen={setIsDropoffCalendarOpen}
                  />
                  <img
                    style={{ rotate: dropdownIconRotationRight }}
                    onClick={toggleDropoffTimeDropdown}
                    className='dropdown-icon'
                    src="/img/dropdown.svg"
                    alt=""
                  />
                  {isTimeDropdownRightOpen && (
                    <div className="time-dropdown-list">
                      {timeSlots.map((time, index) => (
                        <p key={index} onClick={() => handleDropoffTimeSelect(time)}>{time}</p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="driver-info-section">
              <div className='country-selector-wrapper' >
                <span>Driver's license issuing country/region</span>
                <img className='one' src="/img/a.svg" alt="" />
              </div>
              <div className='country-selector-wrapper' >
                <div onClick={openCountryList} style={{ cursor: "pointer", userSelect: "none" }}>
                  <span>{selectedC}</span>
                  <img src="/img/dropdown.svg" style={{ rotate: listRotate }} alt="" />

                </div>
                {openList &&
                  <div className='country-selector-dropdown'>
                    <div className="country-search-input">
                      <Search size={14} color='#6B7280' />
                      <input
                        type="search"
                        placeholder='Country or region'
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                      />
                    </div>
                    {filteredItems.map((item, i) => {
                      return (
                        <div key={i} className="country-option" onClick={() => setSelectedC(item.name) || setOpenList(false) || setListRotatet('0deg')}>
                          <img src={item.img} alt="" />
                          <p>{item.name}</p>
                        </div>
                      )
                    })}
                  </div>
                }
              </div>
            </div>

            <div className="driver-info-section">
              <div>
                <span>Driver's Age</span>
              </div>
              <div style={{ position: "relative" }}>
                <div onClick={() => setOpenAge((prev) => !prev) || setDropdownRotateAge("180deg")} >
                  <span>{selectedAge}</span>
                  <img src="/img/dropdown.svg" style={{ rotate: dropdownRotateAge }} alt="" />
                </div>
                {openAge &&
                  <div className="dropdown-age">
                    {["18-29", "30-60", "61-70", "71-90"].map((age) => (
                      <div key={age} onClick={() => setSelectedAge(age) || setOpenAge(false) || setDropdownRotateAge("0deg")}>{age}</div>
                    ))}
                  </div>
                }
              </div>
            </div>

            <div className="search-button-container">
              <button onClick={navigateToShop}>
                <img src="/img/search.svg" alt="" />
                <span>Search</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <BrandService />

    </div>
  )
}

export default HomePage
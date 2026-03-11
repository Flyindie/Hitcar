import { useEffect, useState } from 'react'
import "./Filter.css"
import axios from 'axios'



function Filter(props) {
  const {
    selectedSeats,
    setSelectedSeats,
    selectedEnergy,
    setSelectedEnergy,
    selectedPriceRange,
    setSelectedPriceRange,
    filteredSegment
  } = props
  

  return (
    <div className='filter'  data-aos="fade-right" data-aos-duration="300" data-aos-easing="ease-out" data-aos-once="true">
      <div className='filter-container'>
        <h2 className='filter-header'>Filters</h2>
        
        <div className='Seats'>
            <h3>Seats</h3>
            <div className='filter-grid'>
                <button 
                    className={selectedSeats === "6-7" ? "active" : ""}
                    onClick={() => setSelectedSeats(selectedSeats === "6-7" ? null : "6-7")}
                >
                    6-7 seats
                </button>
                <button 
                    className={selectedSeats === "4-5" ? "active" : ""}
                    onClick={() => setSelectedSeats(selectedSeats === "4-5" ? null : "4-5")}
                >
                    4-5 seats
                </button>
                <button 
                    className={selectedSeats === "8+" ? "active" : ""}
                    onClick={() => setSelectedSeats(selectedSeats === "8+" ? null : "8+")}
                >
                    8+ seats
                </button>
                <button 
                    className={selectedSeats === "<4" ? "active" : ""}
                    onClick={() => setSelectedSeats(selectedSeats === "<4" ? null : "<4")}
                >
                    less than 4<br/>seats
                </button>
            </div>
        </div>

        <div className='Energy-Source'>
            <h3>Energy Source & Drivetrain</h3>
            <div className='filter-grid'>
                <button 
                    className={selectedEnergy === "Electric" ? "active" : ""}
                    onClick={() => setSelectedEnergy(selectedEnergy === "Electric" ? null : "Electric")}
                >
                    Electric
                </button>
                <button 
                    className={selectedEnergy === "Fuel" ? "active" : ""}
                    onClick={() => setSelectedEnergy(selectedEnergy === "Fuel" ? null : "Fuel")}
                >
                    Fuels
                </button>
                <button 
                    className={selectedEnergy === "Hybrid" ? "active" : ""}
                    onClick={() => setSelectedEnergy(selectedEnergy === "Hybrid" ? null : "Hybrid")}
                >
                    Hybrid
                </button>
            </div>
        </div>

        <div className='Drivetrain'>
            <h3>Price Range</h3>
            <div className='filter-grid'>
                <button 
                     className={selectedPriceRange === "<1200" ? "active" : ""}
                    onClick={() => setSelectedPriceRange(selectedPriceRange === "<1200" ? null : "<1200")}
                >
                    Under ฿ 1200
                </button>
                <button 
                    className={selectedPriceRange === "1200-1400" ? "active" : ""}
                    onClick={() => setSelectedPriceRange(selectedPriceRange === "1200-1400" ? null : "1200-1400")}
                >
                    ฿ 1200-1400
                </button>
                <button 
                    className={selectedPriceRange === "1401-1600" ? "active" : ""}
                    onClick={() => setSelectedPriceRange(selectedPriceRange === "1401-1600" ? null : "1401-1600")}
                >
                    ฿ 1401-1600
                </button>
                <button 
                    className={selectedPriceRange === "1601-1800" ? "active" : ""}
                    onClick={() => setSelectedPriceRange(selectedPriceRange === "1601-1800" ? null : "1601-1800")}
                >
                    ฿ 1601-1800
                </button>
                <button 
                    className={selectedPriceRange === ">1800" ? "active" : ""}
                    onClick={() => setSelectedPriceRange(selectedPriceRange === ">1800" ? null : ">1800")}
                >
                    Over THB 1800
                </button>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Filter
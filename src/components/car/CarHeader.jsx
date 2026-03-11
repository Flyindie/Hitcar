import React, { useState } from 'react'
import Carlist from '../Carlist'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import './CarHeader.css'

const CarHeader = (props) => {
  const { selectedSegment, setSelectedSegment, filteredSegment,locate } = props

  const [carList] = useState([
    { sizeCar: "All models", price: 74.39, imgN: 0 },
    { sizeCar: "Small Car", price: 74.37, imgN: 1 },
    { sizeCar: "Medium & Large", price: 115.22, imgN: 2 },
    { sizeCar: "Premium", price: 455.22, imgN: 3 },
    { sizeCar: "SUV", price: 566.11, imgN: 4 },
    { sizeCar: "Pickup", price: 566.12, imgN: 5 },
    { sizeCar: "Van", price: 566.16, imgN: 6 }, 
  ])

  const [page, setPage] = useState(0)
  
  const itemsPerPage = 5
  const startIndex = page * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const visibleCars = carList.slice(startIndex, endIndex)
  const hasPrev = page > 0
  const hasNext = endIndex < carList.length

  const handleCarSelect = (car) => {
    setSelectedSegment(car.sizeCar)
  }

  return (
    <div className='w'>
      <div className="car-header-container" data-aos="fade-down" data-aos-easing="ease-out" data-aos-duration="300" data-aos-once="true">
        <ChevronLeft
          className={`btn ${!hasPrev ? 'disabled' : ''}`}
          onClick={() => hasPrev && setPage(page - 1)}
        />

        <div className="list">
          {visibleCars.map((car, index) => (
            <div 
              key={index} 
              className={car.sizeCar === selectedSegment ? "car-sl selected" : "car-sl"}  
              onClick={() => handleCarSelect(car)}
            >
              <p>{car.sizeCar}</p>
              <p>From THB {car.price}</p>
              <img src={`/img/cars/car-list${car.imgN}.svg`} alt="" />
            </div>
          ))}
        </div>

        <ChevronRight
          className={`btn ${!hasNext ? 'disabled' : ''}`}
          onClick={() => hasNext && setPage(page + 1)}
        />
      </div>

      <Carlist filteredSegment={filteredSegment} locate={locate} />
    </div>
  )
}

export default CarHeader
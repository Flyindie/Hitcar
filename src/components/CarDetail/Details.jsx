import React from 'react'
import CarDetail from './CarDetail'
import './Details.css'
import NavbarDetails from './NavbarDetails'

const Details = () => {
    
  return (
    <div className="detail-container">
        <NavbarDetails/>
        <CarDetail/>
    </div>
  )
}

export default Details
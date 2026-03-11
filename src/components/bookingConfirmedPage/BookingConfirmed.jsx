import React from 'react'
import BookingInfo from './BookingInfo.jsx'
import NavbarDetails from '../CarDetail/NavbarDetails.jsx'

import './bookingConfirmed.css'
import Footer from '../Footer.jsx'

const BookingConfirmed = () => {
    
  return (
    <div className="detail-container">
        <NavbarDetails/>
        <BookingInfo/>
        <Footer/>
    </div>
  )
}

export default BookingConfirmed
import { useEffect, useState } from 'react'

import "./MyBookings.css"
import MemberSidebar from './MemberSidebar.jsx'
import BookingList from './BookingList.jsx'
import Navbar from '../Navbar.jsx'

function MyBookings() {

  const bmwCar = '/img/cars/BMWcar.svg'

  return (
    <div className='cons'>
      <Navbar />
      <img className='bg-my' src="/img/bg-my.svg" alt="" />

      <div className='MyBookings-backGround'>
        <img className='bmw-background' src={bmwCar} />

        <MemberSidebar />

        <div className='MyBookings-container'  data-aos="fade-left">
          <BookingList />
        </div>
      </div>
    </div>
  )

}

export default MyBookings
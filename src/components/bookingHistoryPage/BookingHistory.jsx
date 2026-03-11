import { useEffect, useState } from 'react'

import "./BookingHistory.css"
import AdminSidebar from '../adminProfilePage/AdminSidebar.jsx'
import HistoryList from './HistoryList.jsx'



function BookingHistory() {

    const carBackGround = '/img/cars/BMWcar.svg'
  
    return (
        <div className='historyListPage-backGround'>
        <img className='thecar-background' src={carBackGround}/>
        <div className="admin-sideBar">
            <AdminSidebar/>
        </div>
        <div className='historyListPage-container' data-aos="fade-left" data-aos-once="true">
            <HistoryList/>
        </div>
        </div>
    )
}

export default BookingHistory
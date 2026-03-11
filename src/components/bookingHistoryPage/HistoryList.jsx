import { useEffect, useRef, useState } from 'react'

import "./HistoryList.css"

function HistoryList() {

    const carIcon = '/img/symbol/Caricon.svg'
    const glass = '/img/symbol/magnifyingGlass.svg'

    const [showDetail, setShowDetail] = useState(false)
    const ref = useRef(null)
  
    return (
        <div>
            <div className='historyList-header' ref={ref}>
                <h1>Paine Kung 2&rsquo;s Booking History</h1>
                <div className='historyList-input'>
                    <img src={glass}/>
                    <input type="text" placeholder="Search Bookings"/>
                </div>
            </div>
            <div className='historyList-container'>
                <div className='historyList-container-core'>
                    <div className='historyList-cell'>
                        <div className='historyList-cell-upper'>
                            <div className='historyList-cell-header'>
                                <img src={carIcon}/>
                                <p>Booking No.</p>
                                <a href="">1688892468895520</a>
                            </div>
                            <button className='historyList-cell-btn' onClick={()=>setShowDetail(!showDetail)}>{showDetail? <p>Hide Details</p>:<p>View Details</p>}</button>
                        </div>
                        {showDetail && (
                            <div className='BookingDetails-container-his'>
                                <div className='BookingDetails-airport-his'>
                                    <h2>Airport Name</h2>
                                    <h3>THB 335.81</h3>
                                </div>
                                <div className='BookingDetails-info-his'>
                                    <div className='BookingDetails-info-cell-his'>
                                        <h3>Pick-up Date</h3>
                                        <p>Octorber 9</p>
                                    </div>
                                    <div className='BookingDetails-info-cell-his'>
                                        <h3>Pick-up Address</h3>
                                        <p>2nd floor Arrival Hall Terminal , Gate 7 - 8 , 999, Bangna-Trad Road., KM.15 Moo 10, Rachathewa Distritct, Bangpli, Samutprakan</p>
                                    </div>
                                    <div className='BookingDetails-info-cell-his'>
                                        <h3>Renter</h3>
                                        <p>Thaporn Phaebandit</p>
                                    </div>
                                    <div className='BookingDetails-info-cell-his'>
                                        <h3>Pick-up Date</h3>
                                        <p>Octorber 12</p>
                                    </div>
                                    <div className='BookingDetails-info-cell-his'>
                                        <h3>Pick-up Address</h3>
                                        <p>2nd floor Arrival Hall Terminal , Gate 7 - 8 , 999, Bangna-Trad Road., KM.15 Moo 10, Rachathewa Distritct, Bangpli, Samutprakan</p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <div className='historyList-last-em' data-aos="fade-down">
                <p>No more bookings</p>
                <button>Search Bookings</button>
            </div>
        </div>
    )
}

export default HistoryList
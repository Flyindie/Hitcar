import { useState } from 'react'

import "./BookingNavbar.css"

function BookingNavbar({ onFilterChange = () => {}, onSearch = () => {}, activeFilter = 'all' }) {
    const glass = '/img/symbol/magnifyingGlass.svg'

    const handleSearchChange = (e) => {
        onSearch(e.target.value)
    }

    return (
        <div>
            <div className='BookingNavbar-header'>
                <h1>My Bookings</h1>
                <div className='BookingNavbar-input'>
                    <img src={glass} alt="search" />
                    <input
                        type="search"
                        placeholder="Search Bookings"
                        onChange={handleSearchChange}
                    />
                </div>
            </div>
            <div className='BookingNavbar-menu'>
                <button
                    className={`BookingMenu-btn ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={() => onFilterChange('all')}
                >
                    All
                </button>
              
                <button
                    className={`BookingMenu-btn ${activeFilter === 'awaiting' ? 'active' : ''}`}
                    onClick={() => onFilterChange('awaiting')}
                >
                    Awaiting Payment
                </button>
               
                <button
                    className={`BookingMenu-btn ${activeFilter === 'completed' ? 'active' : ''}`}
                    onClick={() => onFilterChange('completed')}
                >
                    Completed
                </button>
               
                <button
                    className={`BookingMenu-btn ${activeFilter === 'canceled' ? 'active' : ''}`}
                    onClick={() => onFilterChange('canceled')}
                >
                    Canceled
                </button>
               
            </div>
        </div>
    )
}

export default BookingNavbar
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import "./MemberSidebar.css"

function MemberSidebar() {
    const memberImg = '/img/symbol/Member.svg'
    const navigate = useNavigate()
    const location = useLocation()
    const [activeButton, setActiveButton] = useState('my-bookings')

    useEffect(() => {
        // Set active button based on current path
        if (location.pathname.includes('my-booking')) {
            setActiveButton('my-bookings')
        } else if (location.pathname.includes('my-account')) {
            setActiveButton('account')
        }
    }, [location])

    return (
    <div>
      <div className='member-account'>
            <img src={memberImg} alt="Member"/>
            <span>Member</span>
      </div>
      <div className='member-menu'>
            <div className='member-container'>
                <button 
                    className={`myBooking-btn ${activeButton === 'my-bookings' ? 'active' : ''}`}
                    onClick={() => {
                        setActiveButton('my-bookings')
                        navigate('/my-booking')
                    }}
                >
                    My Bookings
                </button>
                <button 
                    className={`account-btn ${activeButton === 'account' ? 'active' : ''}`}
                    onClick={() => {
                        setActiveButton('account')
                        navigate('/my-account')
                    }}
                >
                    Account
                </button>
            </div>
      </div>
    </div>
  )
}

export default MemberSidebar
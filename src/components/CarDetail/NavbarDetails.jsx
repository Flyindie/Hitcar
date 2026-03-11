import { ChevronRight } from 'lucide-react'
import React, { useEffect } from 'react'
import './NavbarDetails.css'
import { Link, useLocation } from 'react-router'

const NavbarDetails = () => {
    const location = useLocation()
    const currentPage = ['/shop', '/detail', '/payments', '/confirm']
    const currentIndex = currentPage.indexOf(location.pathname)
    


    return (
        <div className='nav-detail'>
            <div className="detail-title">
                <Link to="/" className='navBar-detail'>Hit<span>Car</span></Link>
                
                {/* Step 1: Search Results */}
                <div 
                    className="list-details"
                    id={currentIndex >= 0 ? 'active' : null}
                >
                    <div className="num"><p>1</p></div>
                    <div className="txt-detail">Search Results</div>
                    <ChevronRight />
                </div>
                
                {/* Step 2: Driver Details */}
                <div 
                    className="list-details"
                    id={currentIndex >= 1 ? 'active' : null}
                >
                    <div className="num"><p>2</p></div>
                    <div className="txt-detail">Driver Details</div>
                    <ChevronRight />
                </div>
                
                {/* Step 3: Payment */}
                <div 
                    className="list-details" 
                    id={currentIndex >= 2 ? 'active' : null}
                >
                    <div className="num"><p>3</p></div>
                    <div className="txt-detail">Payment</div>
                    <ChevronRight />
                </div>
                <div 
                    className="list-details" 
                    id={currentIndex >= 3 ? 'active' : null}
                >
                    <div className="num"><p>4</p></div>
                    <div className="txt-detail">Confirmation</div>
                    <ChevronRight />
                </div>
            </div>
        </div>
    )
}

export default NavbarDetails
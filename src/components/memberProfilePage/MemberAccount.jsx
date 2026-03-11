import { useEffect, useState } from 'react'

import "./MemberAccount.css"
import MemberProfile from './MemberProfile.jsx'
import MemberSidebar from '../andyComponents2/MemberSidebar.jsx'
import NavbarDetails from '../CarDetail/NavbarDetails.jsx'
import Navbar from '../Navbar.jsx'


// import './test.css'
function MemberAccount() {

  const carBackGround = '/img/background/image 35.svg'
  
  return (
   <div>
  
      <Navbar/>
      <img className="bg-my" alt="" src="/img/bg-my.svg"></img>
     <div className='memberAccount-backGround'>
      <img className='thecar-background' src={carBackGround}/>
      <MemberSidebar/>
      <div data-aos="fade-left">
          <MemberProfile/>
          <div className='member-profile-container'>
              <a href="">Delete My Account</a>
              <p className='member-profile-title'>Once deleted, all account information will be removed. You will not be able to recover this information</p>
          </div>
      </div>
    </div>
   </div>
  )
}

export default MemberAccount
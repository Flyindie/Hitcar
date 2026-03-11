import { useEffect, useState } from 'react'

import "./MemberList.css"

import AdminSidebar from '../adminProfilePage/AdminSidebar.jsx'
import MemberListDisplay from './MemberListDisplay.jsx'

function MemberList() {

    const carBackGround = '/img/background/image 35.svg'
  
    return (
        <div className='memberListPage-backGround'>
        <img className='thecar-background' src={carBackGround}/>
        <div className="admin-sideBar">
            <AdminSidebar/>
        </div>
        <div className='memberListPage-container' data-aos="fade-left" data-aos-once="true">
            <MemberListDisplay/>
        </div>
        </div>
    )
}

export default MemberList
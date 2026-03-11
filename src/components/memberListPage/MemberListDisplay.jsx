import { useEffect, useState } from 'react'

import "./MemberListDisplay.css"

function MemberListDisplay() {

    const moreIcon = '/img/symbol/threePointIcon.svg'
    const profileImg = '/img/profile.svg'
    const coinIcon = '/img/coin.svg'
  
    return (
        <div className='memberList-display'>
            <div className="memberList-headerContainer">
                <h1 className='memberList-header'>Member list</h1>
            </div>
            <div className='memberList-columnContainer'>
                <div className='memberList-columnHeader'>
                    <img className='memberList-columnImg' src={profileImg}/>
                    <div>
                        <h3 className='memberList-column-header'>Paine Kung 2</h3>
                    </div>
                </div>
                <img className='memberList-columnIcon' src={moreIcon}/>
            </div>
        </div>
    )
}

export default MemberListDisplay
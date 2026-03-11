import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
      <div className='info-container'>
                <div className='info-opject'>
                    <h2>Contact us</h2>
                    <p>kritsanapon.t@ku.th</p>
                    <p>thaporn.p@ku.th</p>
                    <p>piyabordin.p@ku.th</p>
                    <p>andreas.n@ku.th</p>
                    <div className='contact-img'>
                        <img src="/img/contact/facebook.svg" alt="" />
                        <img src="/img/contact/instagram.svg" alt="" />
                        <img src="/img/contact/youtube.svg" alt="" />
                    </div>
                </div>
                <div className='info-opject'>
                    <h2>About</h2>
                    <p>A smart car rental
                        platform designed
                        for convenience, 
                        trust, and flexibility.</p>
                </div>
                <div className='info-opject'>
                    <h2>Other services</h2>
                    <p>Nah I’m just kidding
                        we don’t have
                        the other services
                        ha ha ha
                        it’s so funny,
                        isn’t it?</p>
                </div>
                <div className='info-payment'>
                    <h3>Payment Methods</h3>
                    <img src="/img/payment.svg" alt="" />
                </div>
            </div>
  )
}

export default Footer
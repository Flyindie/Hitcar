import { useEffect, useState } from 'react'
import "./BrandService.css"
import Footer from './Footer'


function BrandService() {

  //   useEffect(() => {
  //   AOS.init({
  //     duration: 1000, // ระยะเวลาของ animation
  //     once: false,     // animate เพียงครั้งเดียว
  //      // offset จากจุดที่จะเริ่ม trigger
  //   })
  // }, [])

  return (
    <div className='BrandService'>
      <div className='container'>
        <div>
          <h1 className='Service-header'>Top Brand Services</h1>
        </div>
        <div className='container-company' >
          <div className='box-company' >
            <img data-aos="fade-up" src="/img/company/mazda.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/idk.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/idk2.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/hundai.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/toyota.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/nissan.svg" alt="" />
            <img  data-aos="fade-up"src="/img/company/isuzu.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/ww.svg" alt="" />
            <img  data-aos="fade-up"src="/img/company/fort.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/honda.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/rolet.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/misubishi.svg" alt="" />
            <img data-aos="fade-up" src="/img/company/bmw.svg" alt="" />
            <img  data-aos="fade-up"src="/img/company/tesla.svg" alt="" />
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default BrandService
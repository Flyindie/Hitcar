import { useEffect, useState } from 'react'
import "./Carlist.css"

import vector from '/img/Vector.svg';
import car from '/img/cars/car pic.svg'
import condition from '/img/symbol/condition.svg'
import automatic from '/img/symbol/Automatic.svg'
import bag from '/img/symbol/bag.svg'
import cardor from '/img/symbol/car-dor.svg'
import disabled from '/img/symbol/disabled.svg'
import book_img from '/img/symbol/bookVector.svg'
import { Link, useNavigate } from 'react-router';
import axios from 'axios';

function Carlist(props) {
  const {filteredSegment,locate} = props
  const [sort, setSort] = useState("")
  const [cars,setCars] = useState([])

  const navigate = useNavigate()
  
  useEffect(()=> {
    const getAllCar = async() => {
             const res =  await axios.get('http://localhost:3000/api/cars-detail')
             const data = res.data
            setCars(data)
         }
         getAllCar()
  },[])

  const gotoDetailShop = (car) => {
    navigate("/detail",{state:{
      car,
      locate
    }})
  }

  return (
    <div className='Carlist' data-aos="fade-down">
      <div className='Carlist-topbar'>
       
        <span>133 cars found</span>
      </div>
     
      {filteredSegment.map((c,i)=> {
        return (
           <div className='car-Opject' key={i}>
          <div className='car-block'>
            <img className='car-img' src={`http://localhost:3000/${c.img_car}`} />
            <div className='car-text-info'>
              <div className='car-header'>
                <div className='car-type'>
                  <p>{c.car_segment}</p>
                </div>
                <div className='car-name'>
                  <p>{c.car_brand} {c.name_model}</p>
                  <img src={condition} />
                </div>
              </div>
              <div className='car-info'>
                <div className='car-info-disabled'>
                  <img src={disabled} />
                  <p>{c.seats}</p>
                </div>
                <div className='car-info-data'>
                  <img src={bag} />
                  <p>{c.baggage}</p>
                </div>
                <div className='car-info-data'>
                  <img src={cardor} />
                  <p>{c.door}</p>
                </div>
                <div className='car-info-data'>
                  <img src={automatic} />
                  <p>{c.gear}</p>
                </div>
                <div className='car-info-data'>
                  <img src={'/img/ff.svg'} />
                  <p>{c.energy}</p>
                </div>
              </div>
            </div>
          </div>
          <div className='car-price'>
            <div>
              <p className='car-text-static'>From</p>
              <p className='car-text-unstatic'>THB {c.price_per_day}</p>
              <p className='car-text-static'>/day</p>
            </div>

            
              <button onClick={()=> gotoDetailShop(c)}>
                <span>book</span>
                <img src={book_img} />
              </button>
            

          </div>
        </div>
        )
      })}
    </div>
  )
}

export default Carlist
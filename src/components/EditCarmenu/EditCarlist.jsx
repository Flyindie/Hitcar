import { useEffect, useState, useContext } from 'react'
import "./EditCarlist.css"

import car from '/img/cars/car pic.svg'
import condition from '/img/symbol/condition.svg'
import automatic from '/img/symbol/Automatic.svg'
import bag from '/img/symbol/bag.svg'
import cardor from '/img/symbol/car-dor.svg'
import disabled from '/img/symbol/disabled.svg'
import book_img from '/img/symbol/bookVector.svg'

import { Link, useNavigate } from 'react-router';
import axios from 'axios';

import { ProviderContext } from '../../main.jsx'

function EditCarlist(props) {
  const {filteredSegment,locate} = props
  const [sort, setSort] = useState("")
  const [cars,setCars] = useState([])

  const {editShow, setEditShow} = useContext(ProviderContext)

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
      <div className='Editlist-topbar'>
       
        <span className='car-count'>133 cars found</span>
        <button className='add-car'><img src="/img/symbol/Plus.svg"/>Add</button>
      </div>
     
      {filteredSegment.map((c,i)=> {
        return (
            <div className='editMenu-ctn'>
                <div className='car-Opject' key={i}>
                    <div className='car-block'>
                        <img className='car-img' src={car} />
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
                    <div className='edit-menu'>
                        <div>
                        <p className='car-text-static'>From</p>
                        <p className='car-text-unstatic'>THB {c.price_per_day}</p>
                        <p className='car-text-static'>/day</p>
                        </div>

                        
                        <button className='car-book'>
                            <span>book</span>
                            <img src={book_img} />
                        </button>
                    </div>
                </div>

                <div className='edit-ctn-btn'>
                    <button className='delete-car'><img src="/img/symbol/bin.svg"/></button>
                    <button onClick={() => setEditShow(!editShow)}><img src="/img/symbol/edit.svg"/></button>
                </div>
            </div>
        )
      })}
    </div>
  )
}

export default EditCarlist
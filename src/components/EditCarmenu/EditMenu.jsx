import React, { useEffect, useState } from 'react'
import './EditMenu.css'

const EditMenu = () => {
    const [segment, setSegment] = useState("")
    const [seats, setSeats] = useState(0)
    const [backages, setBackages] = useState(0)
    const [doors, setDoors] = useState(0)
    const [gears, setGears] = useState("")
    const [energy, setEnergy] = useState("")

    const [carPrice, setPrice] = useState(0)
    const [carName, setName] = useState("")

    const openSegment = (e) => {
        e.preventDefault()
    }

  return (
    <div className='editMode-filter'>
        <form className='editMode' onSubmit={openSegment}>
            <h1 className='editMode-header'>Edit car info</h1>
            <div className='editMode-whiteBox'>
                <div className='change-img'>
                    <img src="/img/cars/car pic.svg"/>
                    <button>Change car pic</button>
                </div>
                <div className='editMode-form'>
                    <div className='editMode-topGrid'>
                        <div>
                            <p className='editMode-label'>Category</p>
                            <select className='topGrid-dropDown' value={segment} onChange={(e) => setSegment(e.target.value)}>
                                <option value="Small car">Small car</option>
                                <option value="Medium & Large">Medium & Large</option>
                                <option value="Premium">Premium</option>
                                <option value="SUV">SUV</option>
                                <option value="Van">Van</option>
                                <option value="Pickup">Pickup</option>
                            </select>
                        </div>
                        <div>
                            <p className='editMode-label'>Model Name</p>
                            <div className='topGrid-input'>
                                <input type="text" value={carName} onChange={(e) => setName(e.target.value)}/>
                            </div>
                        </div>
                    </div>
                    <div className='editMode-buttomGrid'>
                        <div>
                            <p className='editMode-label'>Seats</p>
                            <select className='buttomGrid-dropDown' value={seats} onChange={(e) => setSeats(e.target.value)}>
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={4}>4</option>
                                <option value={5}>5</option>
                                <option value={6}>6</option>
                            </select>
                        </div>
                        <div>
                            <p className='editMode-label'>Backages</p>
                            <select className='buttomGrid-dropDown' value={backages} onChange={(e) => setBackages(e.target.value)}>
                                <option value={1}>1</option>
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={4}>4</option>
                            </select>
                        </div>
                        <div>
                            <p className='editMode-label'>Doors</p>
                            <select className='buttomGrid-dropDown' value={doors} onChange={(e) => setDoors(e.target.value)}>
                                <option value={2}>2</option>
                                <option value={3}>3</option>
                                <option value={4}>4</option>
                            </select>
                        </div>
                        <div>
                            <p className='editMode-label'>Gear</p>
                            <select className='buttomGrid-dropDown' value={gears} onChange={(e) => setGears(e.target.value)}>
                                <option value="Automatic">Automatic</option>
                                <option value="Manual">Manual</option>
                            </select>
                        </div>
                        <div>
                            <p className='editMode-label'>Energy Source</p>
                            <select className='buttomGrid-dropDown' value={energy} onChange={(e) => setEnergy(e.target.value)}>
                                <option value="Electric">Electric</option>
                                <option value="Fuel">Fuel</option>
                                <option value="Hybrid">Hybrid</option>
                            </select>
                        </div>
                        <div>
                            <p className='editMode-label'>Price per day</p>
                            <div className='price-input'>
                                <img src="/img/symbol/Dollar.svg" alt="" />
                                <input type="number" value={carPrice} onChange={(e) => {setPrice(e.target.value)}}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='editMode-confirmBox'>
                <button className='editMode-cancle'>Cancel</button>
                <button className='editMode-save' type='submit'>Save Changes</button>
            </div>
        </form>
    </div>
  )
}
 export default EditMenu
import { useEffect, useState } from 'react'
import "./App.css"
import HomePage from './components/HomePage.jsx'
import Navbar from './components/Navbar.jsx'
import EditShop from './components/EditCarmenu/EditShop.jsx'
import AdminAccount from './components/adminProfilePage/AdminAccount.jsx'

function App() { 

  {/*<Navbar/>
        <HomePage/> */}
  return (
    <div className='lol'>
        <Navbar/>
        <HomePage/>
    </div>
  )
}  
 
export default App
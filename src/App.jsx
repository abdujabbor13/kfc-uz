import React from 'react'
import Home from './home/Home'
import Menu from "./menu/Menu"
import { Route, Routes } from 'react-router-dom'
import Location from './restorans/Location'
import Halal from './halal/Halal'

const App = () => {
    return (
    <div>
      <Routes>
        <Route index element={<Home />} />
        <Route path='/menu' element={<Menu />} />
        <Route path='/restoran' element={<Location />} />
        <Route path='/halal' element={<Halal />} />
      </Routes>
    </div>
  )
}

export default App

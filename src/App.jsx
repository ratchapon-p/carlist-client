import { useState } from 'react'
import { BrowserRouter,Routes, Route } from 'react-router-dom'

import AuthRoute from '@/components/AuthRoute/AuthRoute'
import './App.css'
import PublicCar from '@/components/CarPage/PublicCar/PublicCar'
import Header from '@/components/Header/Header'
import CarDetails from './components/CarPage/PrivateCar/CarDetails'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route 
            path='/detail/:id'
            element={
              <CarDetails />
            }
          />
          <Route 
            path='/'
            element={<PublicCar />}
          />
          <Route 
            path='/auth'
            element={<AuthRoute />}
          />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

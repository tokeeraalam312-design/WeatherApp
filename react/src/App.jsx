
import { useEffect } from 'react'
import './index.css'
import WeatherCard from './WeatherCard'
import axios from 'axios'

function App() {

  const getWeather =async()=>{
    try {
      const API ="https://api.openweathermap.org/data/2.5/weather?lat=44.34&lon=10.99&appid={API key}"

      const res =await axios.get(API)
      console.log(res.data)
      
    } catch (error) {
      console.log("axios error", error.response.data)
    }
  }

  useEffect(()=>{
    getWeather()
  })

  return (
    <>
   <h1 className='text-white font-bold text-lg'>weather app</h1>
   <WeatherCard/>
   </>
  )
}

export default App

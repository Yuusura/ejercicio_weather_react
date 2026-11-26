import { useState, useEffect } from 'react'
import WeatherForm from './components/weatherForm/WeatherForm'
import WeatherCard from './components/weatherCard/WeatherCard'
import WeatherList from './components/weatherList/WeatherList'
import { WeatherContext } from './context/FormContext'
import fetchWeatherAPI from "./utils/fetchWeatherAPI.js"
import "./app.css"


function App() {

  const [city, editCity] = useState("Madrid")
  const [showError, editShowError] = useState(false)
  const [showErrorMessage, editShowErrorMessage] = useState("")
  const [weatherJSON, editWeatherJSON] = useState({})

  async function searchCity(event) {
    event.preventDefault()

    if (city.trim() === "") {
      editShowError(true)
      editShowErrorMessage("Introduce una ciudad")
    } else {
      editShowError(false)
      editShowErrorMessage("")
      editWeatherJSON(await fetchWeatherAPI(city))
    }
  }

  // useEffect(() => {
  //   fetchWeatherAPI("Madrid")
  // }, [])

  return (
    <main>
      {
        showError ? showErrorMessage : null
      }
      <WeatherContext.Provider value={{ city, editCity, searchCity, weatherJSON }}>
        <WeatherForm />
        <section>
          <div>
            <WeatherCard />
          </div>
          <div>
            <WeatherList />
          </div>
        </section>
      </WeatherContext.Provider>
    </main>
  )
}

export default App

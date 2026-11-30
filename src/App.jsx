import { useState, useEffect } from 'react'
import WeatherForm from './components/weatherForm/WeatherForm'
import WeatherCard from './components/weatherCard/WeatherCard'
import WeatherList from './components/weatherList/WeatherList'
import fetchWeatherAPI from "./utils/fetchWeatherAPI.js"
import "./app.css"


function App() {

  const [city, editCity] = useState("Madrid")
  const [cityWeatherData, editCityWeatherData] = useState({})

  useEffect(() => {
    const initialCharge = async () => {
      try {
        const cityWeatherDataFormated = await fetchWeatherAPI(city)
        editCityWeatherData(cityWeatherDataFormated)
      } catch (e) {
        editCityWeatherData({})
        console.error(e)
      }
    }
    initialCharge()
  }, [city])

  function searchCity(city) {
    console.log("*************************************");
    console.log(city);
    alert(city);
    editCity(city);
  }

  const weatherClass = cityWeatherData.weather
    ? cityWeatherData.weather.toLowerCase()
    : 'soft'


  return (
    <main className={`app-shell weather-${weatherClass}`}>
      <div className="page-content">
        <header className="intro">
          <p className="intro-kicker">Pronóstico bonito, día bonito</p>
          <h1>¿Qué tiempo hace?</h1>
          <p>Busca una ciudad y mira qué tiene preparado el cielo.</p>
        </header>

        <WeatherForm
          city={city}
          editCity={editCity}
          searchCity={searchCity}
        />

        <section className="weather-layout" aria-label="Pronóstico del tiempo">
          <article className="weather-panel current-panel">
            <WeatherCard cityWeatherData={cityWeatherData} />
          </article>
          <article className="weather-panel forecast-panel">
            <WeatherList cityWeatherData={cityWeatherData} />
          </article>
        </section>
        <p className="footer-note">Hecho con un poquito de magia meteorológica ✦</p>
      </div>
    </main>
  )
}

export default App

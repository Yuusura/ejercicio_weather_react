import { showImage } from "../../utils/imageUtils"

function WeatherList({ cityWeatherData }) {
    const forecast = cityWeatherData.nextDays
        ? cityWeatherData.nextDays.filter(item => item.dt_txt.split(" ")[0] !== cityWeatherData.date)
        : []

    return (
        <section aria-labelledby="forecast-title">
            <div className="section-heading">
                <div>
                    <p className="eyebrow">Sigue el pronóstico</p>
                    <h2 className="section-title" id="forecast-title">Próximos días</h2>
                    <p className="section-subtitle">Una pequeña mirada a lo que viene</p>
                </div>
            </div>

            {forecast.length > 0 ? (
                <ul className="hourly-list">
                    {forecast.map(item => {
                        const [date, time] = item.dt_txt.split(" ")
                        const image = showImage(item.weather[0].main, time)
                        return (
                            <li className="hourly-item" key={item.dt}>
                                <span className="hour-label">
                                    {date}<br />{time.slice(0, 5)}
                                </span>
                                <span className="condition-text">{item.weather[0].description}</span>
                                <span className="hour-icon-wrap">
                                    {image && <img className="hour-icon" src={image} alt="" />}
                                </span>
                                <span className="hour-temp">{Math.round(item.main.temp)}°</span>
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <p className="empty-state">Tu pronóstico extendido aparecerá aquí en un momento ☁️</p>
            )}
        </section>
    )
}

export default WeatherList

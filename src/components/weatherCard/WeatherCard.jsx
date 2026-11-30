import { showImage } from "../../utils/imageUtils"

function WeatherCard({ cityWeatherData }) {
    const today = cityWeatherData.nextDays
        ? cityWeatherData.nextDays.filter(day => day.dt_txt.split(" ")[0] === cityWeatherData.date)
        : []
    const heroImage = showImage(cityWeatherData.weather, cityWeatherData.time)
    const temperature = Number.isFinite(Number(cityWeatherData.temp))
        ? Math.round(Number(cityWeatherData.temp))
        : "—"

    return (
        <article>
            <div className="current-heading">
                <div>
                    <p className="eyebrow">Tu tiempo ahora</p>
                    <h2 className="city-name">{cityWeatherData.city || "Madrid"}</h2>
                    <p className="weather-description">{cityWeatherData.description || "Preparando el pronóstico…"}</p>
                </div>
                <span className="condition-badge">
                    <span className="condition-dot" aria-hidden="true"></span>
                    {cityWeatherData.weather || "Hoy"}
                </span>
            </div>

            <div className="hero-weather">
                {heroImage
                    ? <img className="hero-illustration" src={heroImage} alt={cityWeatherData.weather || "Ilustración del tiempo"} />
                    : <span className="hero-illustration" role="img" aria-label="Nube">🌤️</span>
                }
                <div>
                    <div className="hero-temperature">
                        {temperature}<span className="hero-unit">°C</span>
                    </div>
                    <p className="feels-label">Temperatura prevista</p>
                </div>
            </div>

            <div className="date-strip">
                <span>Pronóstico de hoy</span>
                <span className="date-value">{cityWeatherData.date || ""}</span>
            </div>

            <div className="section-heading" style={{ marginTop: "1.35rem" }}>
                <div>
                    <h3 className="section-title">Próximas horas</h3>
                    <p className="section-subtitle">El cielo, paso a paso</p>
                </div>
            </div>

            {today.length > 0 ? (
                <ul className="hourly-list">
                    {today.map(hour => {
                        const time = hour.dt_txt.split(" ")[1]
                        const image = showImage(hour.weather[0].main, time)
                        return (
                            <li className="hourly-item" key={hour.dt}>
                                <span className="hour-label">{time.slice(0, 5)}</span>
                                <span className="condition-text">{hour.weather[0].description}</span>
                                <span className="hour-icon-wrap">
                                    {image && <img className="hour-icon" src={image} alt="" />}
                                </span>
                                <span className="hour-temp">{Math.round(hour.main.temp)}°</span>
                            </li>
                        )
                    })}
                </ul>
            ) : (
                <p className="empty-state">En cuanto llegue el pronóstico, verás aquí las próximas horas ✨</p>
            )}
        </article>
    )
}

export default WeatherCard

import { useContext } from "react"
import { WeatherContext } from "../../context/FormContext"

function WeatherCard() {
    const { weatherJSON } = useContext(WeatherContext)
    return (
        <>
            {JSON.stringify(weatherJSON?.city)}
            <h1>Hoy:</h1>
            <img src="../../assets/dom.png" alt="Soleado"></img>
            <h2>Temperatura ahora</h2>
            <h2>Temperatura próximas horas</h2>
        </>
    )
}

export default WeatherCard
import { useContext } from "react"
import { WeatherContext } from "../../context/FormContext"

function WeatherForm() {
    const { city, editCity, searchCity } = useContext(WeatherContext) //Para poder usar el contexto

    return (
        <>
            <form onSubmit={searchCity}>
                <label for="search">Buscar ciudad</label>
                <input onChange={(e) => editCity(e.target.value)} type="text" value={city} id="search" placeholder="Madrid"></input>
                <button type="submit">Buscar</button>
            </form>
        </>
    )
}

export default WeatherForm
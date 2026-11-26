import { cleanData } from "./cleanData"

async function fetchWeatherAPI(city) {
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city},ES&appid=${import.meta.env.VITE_OPEN_WEATHER_API_KEY}`)

        // esperamos los datos de la api
        const data = await res.json()

        //le pasamos los datos de la api a una funcion que nos limpia los datos inecesarios y solo nos muestra los parametros necesarios y para el dia y la hora que toca
        const dataCleaned = cleanData(data.list)

        //por hacer para mañana, devolver los datos una vez hayamos visto que datos de la api realemente nos queremos queda (nombre,temperatura,hora,etc)

        //return dataCleaned
        console.log(dataCleaned)
    } catch (e) {
        console.error(e);
    }
}

export default fetchWeatherAPI
async function fetchWeatherAPI(city) {
    try {
        const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?units=metric&q=${city}&appid=${import.meta.env.VITE_OPEN_WEATHER_API_KEY}`)
        const data = await res.json()
        console.log(data);
        if (data.cod === "404") {
            return data //{"cod": "404", "message": "city not found"}
        }
        return {
            city: data.city.name,
            date: data.list[0].dt_txt.split(" ")[0],
            time: data.list[0].dt_txt.split(" ")[1],
            temp: data.list[0].main.temp,
            weather: data.list[0].weather[0].main,
            description: data.list[0].weather[0].description,
            nextDays: data.list,
        }
    } catch (e) {
        console.error(e);
    }
}

export default fetchWeatherAPI
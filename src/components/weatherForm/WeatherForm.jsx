import { useDebounce } from 'use-debounce';
import { useState, useEffect } from 'react';

function WeatherForm({ city, searchCity, editCity }) {
    const [text, setText] = useState('');
    const [value] = useDebounce(text, 3000);

    useEffect(() => {
        editCity(text)
    }, [value]) // cuando se ejecute value, se lanza el useEffect

    const handleSubmit = e => {
        e.preventDefault();
        searchCity(text)
    }

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="search">Buscar ciudad</label>
            <span className="search-icon" aria-hidden="true">⌕</span>
            <input
                onChange={(e) => setText(e.target.value)}
                defaultValue={city}
                type="text"
                id="search"
                placeholder="Escribe una ciudad…"
                autoComplete="off"
            />
            <button type="submit">Buscar <span aria-hidden="true">→</span></button>
        </form>
    )
}

export default WeatherForm

import { useState, useEffect } from "react";
import { useWeatherApi } from "./hooks/useWeatherApi";
import { formattedTemp } from "./helpers/formatters";

export const WheatherApp = () => {
    const [ciudad, setCiudad] = useState("");
    
    const { data, isLoading, error, fetchData } = useWeatherApi();
    
    const handleCambioCiudad = (e) => {
      setCiudad(e.target.value);
    };
    
    const handleSubmit = (e) => {
      e.preventDefault();
      if (ciudad.length > 0) fetchData(ciudad);
    };

  return (
    <>
      <div className="container">
        <h1>WheatherApp</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Ingrese una Ciudad"
            value={ciudad}
            onChange={handleCambioCiudad}
          />
          <button type="submit">Buscar</button>
        </form>
      </div>

      {isLoading && <p>Cargando...</p>}

      {error && <p>Error en los datos: {error.menssaje}</p>}

      {data && (
        <div className="container--data">
          <h2>{data.name},{data.sys.country}</h2>
            <p>Temperatura: {formattedTemp(data.main.temp)}°C</p>
            <p>Humedad: {data.main.humidity}%</p>
            <p>Condición meteorológica: {data.weather[0].description}</p> 
          <div className="container--descriptio">
          <img 
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} 
            alt="weather icon"
            />
          </div>
        </div>
      )}
    </>
  );
};

import { useState } from "react";

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const urlBase = import.meta.env.VITE_OPENWEATHER_URL_BASE;

export const useWeatherApi = () => {
    const [data, setData] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    
    const fetchData = async (ciudad) => {
      setData(null);
      setError(null);
      setIsLoading(true);
      try {
        const response = await fetch(`${urlBase}?q=${ciudad}&appid=${API_KEY}`);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const jsonData = await response.json();
        setData(jsonData);
      } catch (error) {
        setError(error);
      } finally {
        setIsLoading(false);
      }
    };

    // El hook devuelve los estados y la función para que el componente los use
  return { data, isLoading, error, fetchData };
}

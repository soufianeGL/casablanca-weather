'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';

interface WeatherData {
  main: {
    temp: number;
    humidity: number;
    pressure: number;
  };
  weather: Array<{
    main: string;
    description: string;
  }>;
  wind: {
    speed: number;
  };
  sys: {
    country: string;
  };
  name: string;
}

export default function WeatherPage() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const apiKey = process.env.NEXT_PUBLIC_OPENWEATHERMAP_API_KEY || 'demo';
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=Casablanca&units=metric&appid=${apiKey}`
        );
        setWeather(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch weather data. Using demo data.');
        setWeather({
          main: { temp: 24, humidity: 65, pressure: 1013 },
          weather: [{ main: 'Sunny', description: 'clear sky' }],
          wind: { speed: 12 },
          sys: { country: 'MA' },
          name: 'Casablanca',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-xl">Loading weather...</p>
      </div>
    );

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-slate-800 rounded-lg shadow-lg p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold mb-4">
          {weather?.name}, {weather?.sys?.country}
        </h1>
        {error && <p className="text-yellow-300 text-sm mb-4">{error}</p>}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-6xl font-bold">{weather?.main?.temp}°C</p>
            <p className="text-lg capitalize text-slate-300">
              {weather?.weather?.[0]?.description}
            </p>
          </div>
          <div className="text-5xl">
            {weather?.weather?.[0]?.main === 'Sunny' ? '☀️' : '🌤️'}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-slate-700 p-4 rounded">
            <p className="text-slate-400">Humidity</p>
            <p className="text-2xl font-bold">{weather?.main?.humidity}%</p>
          </div>
          <div className="bg-slate-700 p-4 rounded">
            <p className="text-slate-400">Wind</p>
            <p className="text-2xl font-bold">{weather?.wind?.speed} m/s</p>
          </div>
          <div className="bg-slate-700 p-4 rounded col-span-2">
            <p className="text-slate-400">Pressure</p>
            <p className="text-2xl font-bold">{weather?.main?.pressure} hPa</p>
          </div>
        </div>
      </div>
    </div>
  );
}

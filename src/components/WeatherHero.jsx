import { useSelector } from 'react-redux';
import WeatherIcon from './WeatherIcon';
import { createSelector } from '@reduxjs/toolkit';
import { shallowEqual } from 'react-redux';

const selectCity = (s) => s.city;
const selectWeatherSlice = (s) => s.weather;

const selectUI = createSelector([selectCity, selectWeatherSlice], (city) => ({
  weatherIconCode: city?.cityData?.weather?.[0]?.icon ?? null,
  temperature: city?.cityData?.main?.temp,
  description: city?.cityData?.weather?.[0]?.description,
}));

export default function WeatherHero() {
  const { weatherIconCode, temperature, description } = useSelector(
    selectUI,
    shallowEqual
  );

  if (!temperature) return null;

  return (
    <div
      className='flex gap-4 items-center justify-between'
      name={weatherIconCode}
    >
      <WeatherIcon code={weatherIconCode} size={140} />
      <div className='text-[#cbc3bd]'>
        <h2 className='text-7xl'>{Math.round(temperature)}°</h2>
        <p className='text-lg'>{description}</p>
      </div>
    </div>
  );
}

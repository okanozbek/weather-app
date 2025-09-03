import { BiDroplet } from 'react-icons/bi';
import { GoArrowDown, GoArrowUp } from 'react-icons/go';
import { PiEye, PiWindLight } from 'react-icons/pi';
import { WiBarometer, WiCloudyGusts } from 'react-icons/wi';
import { createSelector } from '@reduxjs/toolkit';
import { shallowEqual, useSelector } from 'react-redux';
import moment from 'moment';
import WxMultiCard from './WxMultiCard';
import WxStatCard from './WxStatCard';
import Forecast from './Forecast';

const selectCity = (s) => s.city;
const selectWeatherSlice = (s) => s.weather;

const selectUI = createSelector(
  [selectCity, selectWeatherSlice],
  (city, weather) => ({
    main: city?.cityData?.main,
    sunrise: city?.cityData?.sys?.sunrise,
    sunset: city?.cityData?.sys?.sunset,
    city: city?.cityData,
    cityStatus: city?.status,
    weatherData: weather?.weatherData,
  })
);

const WeatherCardList = () => {
  const { main, city, sunrise, sunset, cityStatus, weatherData } = useSelector(
    selectUI,
    shallowEqual
  );

  console.log('weatherDATA', weatherData?.list);
  
  if (cityStatus === 'failed') return null;
  


  return (
    <>
      <div className='grid gap-3 md:grid-cols-2 lg:grid-cols-6 xl:grid-cols-9'>
        <WxMultiCard
          title='Feels Like'
          className='md:col-span-2 lg:col-span-2 xl:col-span-3'
          items={[
            {
              label: 'Min',
              value: `${Math.floor(main?.temp_min ?? 0)}°`,
              icon: (
                <GoArrowDown className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
              ),
            },
            {
              label: 'Max',
              value: `${Math.round(main?.temp_max ?? 0)}°`,
              icon: (
                <GoArrowUp className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
              ),
            },
          ]}
        />
        <WxMultiCard
          title='Sunrise/Sunset'
          className='md:col-span-2 lg:col-span-2 xl:col-span-3'
          items={[
            {
              label: sunrise ? moment.unix(sunrise).format('A') : '',
              value: sunrise ? moment.unix(sunrise).format('HH:mm') : '',
              icon: (
                <GoArrowDown className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
              ),
            },
            {
              label: sunset ? moment.unix(sunset).format('A') : '',
              value: sunset ? moment.unix(sunset).format('HH:mm') : '',
              icon: (
                <GoArrowUp className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
              ),
            },
          ]}
        />
        <WxMultiCard
          title='Sea/Ground'
          className='md:col-span-2 lg:col-span-2 xl:col-span-3'
          items={[
            {
              label: 'hPa',
              value: main?.sea_level,
              icon: (
                <WiBarometer className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
              ),
            },
            {
              label: 'hPa',
              value: main?.grnd_level,
              icon: (
                <WiBarometer className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
              ),
            },
          ]}
        />
      </div>
      <div className='grid gap-3 grid-cols-2 lg:grid-cols-none lg:auto-cols-[1.4fr] xl:auto-cols-[1.8fr] lg:grid-flow-col'>
        <WxStatCard
          title='Wind Speed'
          icon={
            <PiWindLight className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
          }
          value={Math.floor(city?.wind?.speed ?? 0)}
          unit='km/h'
        />
        <WxStatCard
          title='Humidity'
          icon={
            <BiDroplet className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
          }
          value={main?.humidity ?? 0}
          unit='%'
        />
        <WxStatCard
          title='Pressure'
          icon={
            <WiBarometer className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
          }
          value={main?.pressure ?? 0}
          unit='hPa'
        />
        <WxStatCard
          title='Gust'
          icon={
            <WiCloudyGusts className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
          }
          value={city?.wind?.gust ?? 0}
          unit='mph'
        />
        <WxStatCard
          title='Visibility'
          icon={
            <PiEye className='w-[40px] h-[40px] xl:w-[50px] xl:h-[50px] text-[#cbc3bd] border rounded-full p-2 border-[#525657] bg-[#313636]' />
          }
          value={city?.visibility ? (city.visibility / 1000).toFixed(1) : 0}
          unit='km'
        />
      </div>

      <Forecast data={weatherData?.list} />
    </>
  );
};

export default WeatherCardList;

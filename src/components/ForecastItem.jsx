import moment from 'moment';
import { useEffect, useState } from 'react';
import WeatherIcon from './WeatherIcon';

const ForecastItem = ({ weather }) => {
  const [daily, setDaily] = useState();

  useEffect(() => {
    if (Object.keys(weather)?.length === 8) {
      const day = weather?.filter(
        (item) => moment.unix(item.dt).utc().format('HH:mm') === '12:00'
      );

      setDaily(day);
    } else {
      const day = weather?.filter(
        (item, index) => index === Math.floor(Object.keys(weather).length / 2)
      );
      setDaily(day);
    }
  }, [moment, weather]);

  return (
    <>
      {daily && (
        <div className='grid grid-cols-1 gap-4'>
          <div key={daily[0]?.dt} className='wx-card-daily'>
            <p className='wx-head-small text-center mb-3'>
              {moment.unix(daily[0].dt).utc().format('dddd')}
            </p>
            <div className='flex justify-center mb-3'>
              <WeatherIcon code={daily[0]?.weather[0]?.icon} size={70} />
            </div>
            <p className='text-sm text-center mb-1'>
              <span className='text-gray-400'>
                {`${Math.floor(daily[0]?.main?.temp_min)}°`}-
              </span>
              <span className='text-white'>{`${Math.floor(
                daily[0]?.main?.temp_max
              )}°`}</span>
            </p>
            <p className='text-sm text-gray-400 text-center'>
              {daily[0]?.weather[0]?.description}
              <br />
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default ForecastItem;

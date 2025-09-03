import React from 'react';
import { useSelector, shallowEqual } from 'react-redux';
import { createSelector } from '@reduxjs/toolkit';
import { getCountryName } from '../utils/countryName';

const selectCity = (s) => s.city;
const selectWeatherSlice = (s) => s.weather;

const selectUI = createSelector([selectCity, selectWeatherSlice], (city) => ({
  cityStatus: city?.status,
  cityName: city?.cityData?.name,
  country: city?.cityData?.sys?.country ?? null,
}));

function LocationInfo() {
  const { country, cityName } = useSelector(selectUI, shallowEqual);

  const countryLabel = getCountryName(country, country?.toLowerCase());

  const flagUrl = country
    ? `https://flagcdn.com/32x24/${country?.toLowerCase()}.png`
    : null;

  return (
    <div>
      <div>
        <p className='text-white/30 mb-1 text-sm text-center lg:text-left'>
          Location
        </p>
        <div className='mb-2'>
          <h4 className='text-[#cbc3bd] text-3xl text-center lg:text-left'>
            {cityName}
          </h4>
        </div>
        <div className='mb-4 text-center lg:text-left'>
          <h5 className='text-[#cbc3bd] text-2xl flex items-center gap-5 '>
            {countryLabel && <p>{countryLabel}</p>}
            {flagUrl && (
              <img
                src={flagUrl}
                srcSet={`${flagUrl} 1x, ${flagUrl.replace(
                  '32x24',
                  '64x48'
                )} 2x`}
                alt={countryLabel}
              />
            )}
          </h5>
        </div>
      </div>
    </div>
  );
}

export default React.memo(LocationInfo);

import React from 'react';
import WeatherCardList from '../../components/WeatherCardList';

function Weather() {
  return (
    <div className="mx-auto w-full space-y-3 px-3">
      <WeatherCardList />
    </div>
  );
}

export default React.memo(Weather);

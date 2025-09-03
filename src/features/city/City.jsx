import { useSelector } from 'react-redux';
import LocateButton from '../../components/LocateButton';
import LocationInfo from '../../components/LocationInfo';
import SearchBar from '../../components/SearchBar';
import WeatherHero from '../../components/WeatherHero';

const City = () => {
  const cityStatus = useSelector((state) => state?.city?.status);  
  const cityError = useSelector((state) => state?.city?.error)

  return (
    <>
      <div className='flex justify-between items-center mt-10 px-3 bg-linear'>
        <div className='relative w-6/6 md:w-full '>
          <SearchBar />
        </div>
        <div className='w-2/12 md:w-auto flex justify-end'>
          <LocateButton />
        </div>
      </div>
      <div className='flex justify-evenly items-center my-8 lg:my-16 lg:flex-row flex-col'>
        {cityStatus !== 'failed' ? (
          <>
            <LocationInfo />
            <div className='flex gap-4 items-center justify-between'>
              <WeatherHero />
            </div>
          </>
        ) : (
          <>
          <div className="wx-card error">
            {cityError}
          </div>
          </>
        )}
      </div>
    </>
  );
};

export default City;

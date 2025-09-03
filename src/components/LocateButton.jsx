import { FiMapPin } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { fetchCurrentWeather } from '../features/weather/weatherSlice';
import { toast } from 'react-toastify';

export default function LocateButton() {
  const dispatch = useDispatch();

  const handleClick = () => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        dispatch(fetchCurrentWeather({ lat: latitude, lon: longitude }));
      },
      (error) => {
        console.error('Error getting location:', error);
        toast.error(`Error getting location: ${error?.message}`, {
          position: 'top-center',
          theme: 'colored',
          autoClose: '5000',
        });
      }
    );
  };

  return (
    <a
      onClick={handleClick}
      className='w-[50px] h-[50px] lg:w-[70px] lg:h-[70px] border border-[#525657] ml-3 rounded-full flex items-center justify-center bg-[#2a2f2d]'
    >
      <FiMapPin className='text-[#cbc3bd] w-[26px] h-[26px] lg:w-[32px] lg:h-[32px]' />
    </a>
  );
}

import { BiSearchAlt } from 'react-icons/bi';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCity, setCity } from '../features/city/citySlice';
import { useEffect } from 'react';
import { toast } from 'react-toastify';

const SearchBar = () => {
  const dispatch = useDispatch();
  const searchCity = useSelector((state) => state.city.searchCity);

  const onChange = (value) => {
    dispatch(setCity(value));
  };

  const onSubmit = (formData) => {
    if (formData.get('search')) {
      dispatch(fetchCity(searchCity));
      dispatch(setCity(''));
    } else {
      toast.error('Enter city name, learn weather forecast!', {
        position: 'top-center',
        theme: 'colored',
        autoClose: '5000'
      });
    }
  };

  useEffect(() => {
    dispatch(fetchCity('Ankara'));
  }, []); // eslint-disable-line

  return (
    <form action={onSubmit} className='relative w-full'>
      <input
        type='search'
        name='search'
        value={searchCity}
        autoComplete='new-password'
        onChange={(e) => onChange(e.target.value)}
        placeholder='Enter city name'
        className='border indent-10 rounded-full px-4 focus:outline-0 text-[#cbc3bd] bg-[#2a2f2d] h-[50px] lg:h-[70px] border-[#525657] w-full'
      />
      <BiSearchAlt
        size={26}
        className='absolute top-1/2 left-6 -translate-y-1/2 text-[#cbc3bd]'
      />
    </form>
  );
};

export default SearchBar;

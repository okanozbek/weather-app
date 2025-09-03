import { ToastContainer } from 'react-toastify';
import './App.css';
import City from './features/city/City';
import Weather from './features/weather/Weather';

function App() {
  return (
    <>
      <div className='container mx-auto'>
        <City />
        <Weather />
        <ToastContainer />
      </div>
    </>
  );
}

export default App;

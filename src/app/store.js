import { configureStore, createListenerMiddleware } from '@reduxjs/toolkit';
import citySlice, { fetchCity } from '../features/city/citySlice';
import weatherSlice, { fetchWeatherData } from '../features/weather/weatherSlice';
const listenerMiddleware = createListenerMiddleware();

listenerMiddleware.startListening({
  actionCreator: fetchCity.fulfilled,
  effect: async (action, listenerApi) => {
    listenerApi.cancelActiveListeners();

    await listenerApi.delay(500);

    const state = listenerApi.getState();
    const { cityData } = state.city;

    console.log('Store burası');
    
  listenerApi.dispatch(fetchWeatherData(cityData.name));
  },
});

const store = configureStore({
  reducer: {
    city: citySlice,
    weather: weatherSlice,
  },
  middleware: (getDefault) =>
    getDefault().prepend(listenerMiddleware.middleware),
});

export default store;

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { fetchCity } from '../city/citySlice';

export const fetchCurrentWeather = createAsyncThunk(
  'weather/fetchCurrentWeather',
  async ({ lat, lon }, thunkAPI) => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather`,
        {
          params: {
            lat,
            lon,
            appid: import.meta.env.VITE_OPEN_WEATHER_API_KEY,
            units: 'metric',
          },
        }
      );
      thunkAPI.dispatch(fetchCity(response.data.name));
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchWeatherData = createAsyncThunk(
  'weather/fetchWeatherData',
  async (city, thunkAPI) => {
    try {
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast`,
        {
          params: {
            q: city,
            appid: import.meta.env.VITE_OPEN_WEATHER_API_KEY,
            units: 'metric',
          },
        }
      );
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  data: null,
  status: 'idle',
  error: null,
  weatherData: null,
  weatherDataStatus: 'idle',
  weatherDataError: null
};

export const weatherSlice = createSlice({
  name: 'weather',
  initialState,
  reducers: {
    clearWeatherData: (state) => {
      state.data = null;
      state.status = 'idle';
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentWeather.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCurrentWeather.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchCurrentWeather.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      .addCase(fetchWeatherData.pending, (state) => {
        state.weatherDataStatus = 'loading';
        state.weatherDataError = null;
      })
      .addCase(fetchWeatherData.fulfilled, (state, action) => {
        state.weatherDataStatus = 'succeeded';
        state.weatherData = action.payload;
      })
      .addCase(fetchWeatherData.rejected, (state, action) => {
        state.weatherDataStatus = 'failed';
        state.weatherDataError = action.payload;
      })
      .addCase(fetchCity.rejected, (state) => {
        state.data = null;
        state.status = 'idle';
        state.error = null;
      });
  },
});

export const { clearWeatherData } = weatherSlice.actions;
export default weatherSlice.reducer;

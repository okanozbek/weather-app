// citySlice.js
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

export const fetchCity = createAsyncThunk(
  'weather/city',
  async (city, thunkAPI) => {
    try {
      const res = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
          import.meta.env.VITE_OPEN_WEATHER_API_KEY
        }`
      );
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || err.message
      );
    }
  }
);

export const citySlice = createSlice({
  name: 'citySlice',
  initialState: {
    searchCity: '',
    cityData: {},
    status: 'idle',
    error: null,
  },
  reducers: {
    setCity: (state, action) => {
      state.searchCity = action.payload;
    },
    setCityData: (state, action) => {
      state.cityData = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCity.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchCity.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.cityData = action.payload;
      })
      .addCase(fetchCity.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
        state.cityData = {};
      });
  },
});

export const { setCity, setCityData } = citySlice.actions;
export default citySlice.reducer;

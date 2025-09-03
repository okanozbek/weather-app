// src/components/WeatherIcon.jsx
import React, { useMemo } from 'react';
import { IoIosSunny } from 'react-icons/io';
import { MdOutlineNightlight } from 'react-icons/md';
import {
  WiDayCloudy,
  WiNightAltCloudy,
  WiCloud,
  WiCloudy,
  WiRainMix,
  WiRain,
  WiThunderstorm,
  WiSnow,
  WiFog,
} from 'react-icons/wi';

const ICONS = Object.freeze({
  '01d': IoIosSunny,
  '01n': MdOutlineNightlight,
  '02d': WiDayCloudy,
  '02n': WiNightAltCloudy,
  '03d': WiCloud,
  '03n': WiCloud,
  '04d': WiCloudy,
  '04n': WiCloudy,
  '09d': WiRainMix,
  '09n': WiRainMix,
  '10d': WiRain,
  '10n': WiRain,
  '11d': WiThunderstorm,
  '11n': WiThunderstorm,
  '13d': WiSnow,
  '13n': WiSnow,
  '50d': WiFog,
  '50n': WiFog,
});

const FALLBACK = WiCloud;

const WEATHER_COLORS = Object.freeze({
  '01d': 'text-yellow-400',
  '01n': 'text-blue-900',
  '02d': 'text-amber-300',
  '02n': 'text-gray-400',
  '03d': 'text-gray-400',
  '03n': 'text-gray-500',
  '04d': 'text-gray-600',
  '04n': 'text-gray-700',
  '09d': 'text-blue-500',
  '09n': 'text-blue-600',
  '10d': 'text-cyan-500',
  '10n': 'text-cyan-400',
  '11d': 'text-purple-600',
  '11n': 'text-purple-800',
  '13d': 'text-sky-300',
  '13n': 'text-sky-200',
  '50d': 'text-gray-300',
  '50n': 'text-gray-400',
});

export default function WeatherIcon({
  code,
  size = 32,
  colorClass,
  color,
  className = '',
  title,
}) {
  const Icon = useMemo(() => ICONS[code] || FALLBACK, [code]);

  const computedColorClass =
    color || colorClass ? colorClass : WEATHER_COLORS[code] || 'text-amber-400';

  const wrapperClass = `inline-flex leading-none ${className}`.trim();

  return (
    <span
      title={title || code}
      role='img'
      aria-label={title || code || 'weather-icon'}
      className={wrapperClass}
    >
      <Icon size={size} color={color} className={computedColorClass} />
    </span>
  );
}

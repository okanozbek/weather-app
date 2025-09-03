import 'moment/locale/tr';
import ForecastItem from './ForecastItem';

export default function Forecast({ data }) {
  const groupsObj = (data ?? []).reduce((acc, it) => {
    const d = it?.dt_txt?.slice(0, 10);
    if (!d) return acc;
    (acc[d] ??= []).push(it);
    return acc;
  }, {});

  const newList = Object.keys(groupsObj)
    .sort((a, b) => a.localeCompare(b))
    .map((k) => groupsObj[k]);

  return (
    <div className='flex flex-col mb-6'>
      <h2 className='text-lg font-semibold mb-2 mt-4 text-white/40'>
        Daily Forecast
      </h2>
      <div className='grid gap-3 grid-cols-2 lg:grid-cols-none lg:auto-cols-[1.4fr] xl:auto-cols-[1.8fr] lg:grid-flow-col'>
        {newList?.map((item, index) => (
          <ForecastItem key={index} weather={item} />
        ))}
      </div>
    </div>
  );
}

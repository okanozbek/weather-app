const WxStatCard = ({ title, icon, value, unit = '', className = '' }) => {
  return (
    <section
      className={`wx-card col-span-1 lg:col-span-2 xl:col-span-1 ${className}`}
    >
      <header className='wx-head'>{title ?? ''}</header>
      <div className='mt-auto flex gap-3 items-center'>
        {icon ?? ''}
        <div className='wx-value xl:text-5xl text-3xl'>
          {value ?? ''}
          {unit && (
            <span className='lg:text-xl text-base font-light text-white/40'>
              {unit ?? ''}
            </span>
          )}
        </div>
      </div>
    </section>
  );
};

export default WxStatCard;

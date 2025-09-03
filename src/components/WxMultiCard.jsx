// components/WxMultiCard.jsx
import React from 'react';

const WxMultiCard = ({
  title,
  items = [],
  className = '',
  valueClassName = 'wx-value text-3xl xl:text-6xl',
}) => {
  return (
    <section className={`wx-card ${className}`}>
      {title && <header className='wx-head'>{title}</header>}

      <div className='wx-row'>
        {items.map((it, idx) => {
          const Icon = it.icon;
          return (
            <div className='wx-kv' key={idx}>
              {Icon ? Icon : null}
              <div>
                {it.label ? <p className='wx-label'>{it.label}</p> : ''}
                <p className={valueClassName}>
                  {it.value ?? '-'}
                  {it.unit ? (
                    <span className='lg:text-xl text-base font-light text-white/40'>
                      {it.unit}
                    </span>
                  ) : null}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WxMultiCard;

import React, { useContext } from 'react';

import { CalendarContext } from '../Context';

export default function DaysLabel({ style, className }) {
  const { dateState } = useContext(CalendarContext);
  const { locale } = dateState;

  const renderDayLabel = (day) => {
    const dayLabel = day.toUpperCase();
    return (
      <div
        key={dayLabel}
        style={style}
        className={['calendar-cell calendar-days-label', className]
          .filter((e) => e)
          .join(' ')}
      >
        {dayLabel}
      </div>
    );
  };

  return locale ? locale.dayNamesShort.map((day) => renderDayLabel(day)) : null;
}

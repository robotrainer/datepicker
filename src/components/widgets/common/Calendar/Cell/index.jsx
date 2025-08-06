import React from 'react';

import { cellNames } from '../constants';

export default function Cell({
  style,
  className,
  cellName,
  isSelected,
  isToday,
  inMonth,
  isDisabled,
  onClick,
  date,
  children,
}) {
  const outerDay = !inMonth
    ? isDisabled
      ? 'outer-day day-disabled'
      : 'outer-day'
    : '';

  return (
    <div
      style={style}
      className={[
        `calendar-cell calendar-${cellName}`,
        cellName === cellNames.DAY ? outerDay : '',
        isSelected ? `${cellName}-selected` : '',
        isToday ? `${cellName}-today` : '',
        className,
      ]
        .filter((e) => e)
        .join(' ')}
      onClick={onClick}
    >
      <div className="calendar-cell-inner">
        <span className='calendar-cell-text'>{children}</span>
      </div>
    </div>
  );
}

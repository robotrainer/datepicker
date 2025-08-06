import React from 'react';

import { getMonths, isSameMonth, leapYear } from '../utils/date-calendar';

import { cellNames } from '../constants';

import Cell from '../Cell';

export default function Months({
  selected,
  year,
  today,
  locale,
  onClickCell = () => {},
}) {
  const renderMonth = (_month) => {
    const date = selected ? new Date(selected) : new Date(today);

    const months30 = [3, 5, 8, 10];

    if (_month === 1 && date.getDate() > 28) {
      if (leapYear(year)) {
        date.setDate(29);
      } else {
        date.setDate(28);
      }
    } else if (months30.includes(_month) && date.getDate() === 31) {
      date.setDate(30);
    }

    date.setFullYear(year, _month);

    const isToday = isSameMonth(date, today);
    const isSelected = selected && isSameMonth(date, selected);

    const onClick = onClickCell(date);

    return (
      <Cell
        key={locale.monthNames[_month]}
        cellName={cellNames.MONTH}
        isToday={isToday}
        isSelected={isSelected}
        onClick={onClick}
      >
        {locale.monthNames[_month]}
      </Cell>
    );
  };

  return today ? getMonths().map(renderMonth) : null;
}

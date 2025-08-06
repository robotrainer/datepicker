import React from 'react';

import { getYears, isSameYear, leapYear } from '../utils/date-calendar';

import { cellNames } from '../constants';

import Cell from '../Cell';

export default function Years({
  selected,
  month,
  year,
  today,
  onClickCell = () => {},
}) {
  const renderYears = (_year) => {
    const date = selected ? new Date(selected) : new Date(today);

    if (month === 2 && date.getDate() > 28) {
      if (leapYear(_year)) {
        date.setDate(29);
      } else {
        date.setDate(28);
      }
    }

    date.setFullYear(_year);

    const isToday = isSameYear(date, today);
    const isSelected = selected && isSameYear(date, selected);

    const onClick = onClickCell(date);

    return (
      <Cell
        key={_year}
        cellName={cellNames.YEAR}
        isToday={isToday}
        isSelected={isSelected}
        onClick={onClick}
      >
        {_year}
      </Cell>
    );
  };

  return today ? getYears(year).map(renderYears) : null;
}

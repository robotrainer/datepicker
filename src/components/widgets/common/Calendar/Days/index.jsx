import React from 'react';

import {
  isSameDay,
  isSameMonth,
  getDateDMY,
  calendar,
} from '../utils/date-calendar';

import { cellNames } from '../constants';

import Cell from '../Cell';

export default function Days({
  selected,
  month,
  year,
  today,
  onClickCell = () => {},
  showOuterDays,
}) {
  const getCalendarDates = () => {
    const calendarMonth = month || +selected.getMonth() + 1;
    const calendarYear = year || selected.getFullYear();

    return calendar(calendarMonth, calendarYear);
  };

  const renderDays = (dateArray, index) => {
    const date = new Date(dateArray[0], dateArray[1] - 1, dateArray[2]);

    const isToday = isSameDay(date, today);
    const isSelected = selected && isSameDay(date, selected);
    const inMonth =
      month && year && isSameMonth(date, new Date(year, month - 1, 1));
    const isDisabled = !showOuterDays;

    const onClick = onClickCell(date);

    return (
      <Cell
        key={`${getDateDMY(date)}-${index}`}
        date={`${getDateDMY(date)}-${index}`}
        cellName={cellNames.DAY}
        isSelected={isSelected}
        isToday={isToday}
        inMonth={inMonth}
        isDisabled={isDisabled}
        onClick={onClick}
      >
        {date.getDate()}
      </Cell>
    );
  };

  return today ? getCalendarDates().map(renderDays) : null;
}

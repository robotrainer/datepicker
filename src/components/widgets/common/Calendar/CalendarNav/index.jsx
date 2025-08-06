import React, { useContext } from 'react';

import { CalendarContext } from '../Context';

import Button from '../Button';
import Chevron from '../Chevron';

import { allViews } from '../constants';
import { getYears } from '../utils/date-calendar';

export default function CalendarNav({ style, className, isChevron = false }) {
  const { dateState, view, onClickCalendarNav } = useContext(CalendarContext);
  const { month, year, locale } = dateState;

  const monthName = locale
    ? locale.monthNames[Math.max(0, Math.min(month - 1, 11))]
    : '';

  const yearsRange = getYears(year);

  return (
    <Button
      style={style}
      className={['calendar-month-year', className].filter((e) => e).join(' ')}
      onClick={onClickCalendarNav}
    >
      <span className="month-year-title">
        {view === allViews.YEARS
          ? `${yearsRange[0]}-${yearsRange[yearsRange.length - 1]}`
          : `${monthName} ${year}`}
      </span>
      {isChevron && <Chevron className="month-year-chevron" toRight={true} />}
    </Button>
  );
}

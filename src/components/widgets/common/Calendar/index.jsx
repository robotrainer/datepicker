import React, {isValidElement } from 'react';

import CalendarProvider from './Context';

import CalendarNav from './CalendarNav';
import CalendarNext from './CalendarNext';
import CalendarPrev from './CalendarPrev';
import CalendarContent from './CalendarContent';

// TODO сделать изолированность компонентов
export default function Calendar({
  value,
  onChange,
  theme = 'light',
  locale = 'ru',
  showOuterDays = false,
  renderCalendarHeader,
  view: viewProps,
  maxDetail = 'days',
  minDetail = 'years',
  animationDuration = 200,
  onCellClick = () => {},
}) {
  return (
    <div className={['calendar', theme].join(' ')}>
      <CalendarProvider
        value={value}
        onChange={onChange}
        locale={locale}
        viewProps={viewProps}
        maxDetail={maxDetail}
        minDetail={minDetail}
        animationDuration={animationDuration}
        onCellClick={onCellClick}
      >
        <div className="calendar-header">
          {isValidElement(renderCalendarHeader) ? (
            renderCalendarHeader
          ) : typeof renderCalendarHeader === 'function' ? (
            renderCalendarHeader()
          ) : (
            <>
              <CalendarNav isChevron={true} />
              <CalendarPrev className="calendar-arrow-prev" />
              <CalendarNext />
            </>
          )}
        </div>

        <div className="calendar-content">
          <CalendarContent showOuterDays={showOuterDays} />
        </div>
      </CalendarProvider>
    </div>
  );
}

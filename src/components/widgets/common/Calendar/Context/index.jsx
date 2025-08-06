import React, { createContext } from 'react';

import useCalendar from '../hooks/useCalendar';

const defaultContext = {
  dateState: {
    selected: null,
    month: null,
    year: null,
    today: null,
    locale: null,
  },
  view: "",
  nextAnimation: false,
  previousAnimation: false,
  animationDuration: 200,
  onClickCell: () => {},
  onClickPrevious: () => {},
  onClickNext: () => {},
  onClickCalendarNav: () => {},
};

export const CalendarContext = createContext(defaultContext);

export default function CalendarProvider({
  value,
  onChange,
  locale,
  viewProps,
  maxDetail,
  minDetail,
  animationDuration,
  children,
  onCellClick,
}) {
  const {
    dateState,
    view,
    nextAnimation,
    previousAnimation,
    onClickCell,
    onClickPrevious,
    onClickNext,
    clearPressureTimer,
    onClickCalendarNav,
  } = useCalendar(
    value,
    onChange,
    locale,
    viewProps,
    maxDetail,
    minDetail,
    animationDuration,
    onCellClick,
  );

  return (
    <CalendarContext.Provider
      value={{
        dateState,
        view,
        nextAnimation,
        previousAnimation,
        animationDuration,
        onClickCell,
        onClickPrevious,
        onClickNext,
        clearPressureTimer,
        onClickCalendarNav,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
}

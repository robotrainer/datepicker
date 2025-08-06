import React, { useContext } from 'react';

import { CalendarContext } from '../Context';

import { allViews } from '../constants';

import CalendarGrid from '../CalendarGrid';
import Months from '../Months';
import Years from '../Years';
import DaysLabel from '../DaysLabel';
import Days from '../Days';

export default function CalendarContent({ showOuterDays }) {
  const {
    dateState,
    view,
    nextAnimation,
    previousAnimation,
    animationDuration,
    onClickCell,
  } = useContext(CalendarContext);
  const { selected, month, year, today, locale } = dateState;

  const currentTransform = nextAnimation
    ? 'translateX(-100%)'
    : previousAnimation
    ? 'translateX(100%)'
    : 'translateX(0%)';

  const prevTransform = previousAnimation
    ? 'translateX(0%)'
    : 'translateX(-100%)';

  const nextTransform = nextAnimation ? 'translateX(0%)' : 'translateX(100%)';

  const animation = nextAnimation || previousAnimation;
  const currentTransitionDuration = animation
    ? `${animationDuration}ms`
    : undefined;

  const prevTransitionDuration = previousAnimation
    ? `${animationDuration}ms`
    : undefined;

  const nextTransitionDuration = nextAnimation
    ? `${animationDuration}ms`
    : undefined;

  switch (view) {
    case allViews.YEARS: {
      const prevYears = year - 12;
      const nextYears = year + 12;

      const years12 = [
        {
          id: 'prevYears',
          year: prevYears,
          transform: prevTransform,
          transitionDuration: prevTransitionDuration,
        },
        {
          id: 'currentYears',
          year: year,
          transform: currentTransform,
          transitionDuration: currentTransitionDuration,
        },
        {
          id: 'nextYears',
          year: nextYears,
          transform: nextTransform,
          transitionDuration: nextTransitionDuration,
        },
      ];

      return (
        <>
          {years12.map((y) => {
            return (
              <CalendarGrid
                key={y.id}
                style={{
                  transform: y.transform,
                  transitionDuration: y.transitionDuration,
                }}
                className="calendar-grid-years"
              >
                <Years
                  selected={selected}
                  month={month}
                  year={y.year}
                  today={today}
                  onClickCell={onClickCell}
                />
              </CalendarGrid>
            );
          })}
        </>
      );
    }
    case allViews.MONTHS: {
      const prevYear = year - 1;
      const nextYear = year + 1;

      const years = [
        {
          id: 'prevYear',
          year: prevYear,
          transform: prevTransform,
          transitionDuration: prevTransitionDuration,
        },
        {
          id: 'currentYear',
          year: year,
          transform: currentTransform,
          transitionDuration: currentTransitionDuration,
        },
        {
          id: 'nextYear',
          year: nextYear,
          transform: nextTransform,
          transitionDuration: nextTransitionDuration,
        },
      ];

      return (
        <>
          {years.map((y) => {
            return (
              <CalendarGrid
                key={y.id}
                style={{
                  transform: y.transform,
                  transitionDuration: y.transitionDuration,
                }}
                className="calendar-grid-months"
              >
                <Months
                  selected={selected}
                  year={y.year}
                  today={today}
                  locale={locale}
                  onClickCell={onClickCell}
                />
              </CalendarGrid>
            );
          })}
        </>
      );
    }
    case allViews.DAYS: {
      const prevMonth = month > 1 ? month - 1 : 12;
      const prevMonthYear = month > 1 ? year : year - 1;

      const nextMonth = month < 12 ? month + 1 : 1;
      const nextMonthYear = month < 12 ? year : year + 1;

      const months = [
        {
          id: 'prevMonth',
          month: prevMonth,
          year: prevMonthYear,
          transform: prevTransform,
          transitionDuration: prevTransitionDuration,
        },
        {
          id: 'currentMonth',
          month: month,
          year: year,
          transform: currentTransform,
          transitionDuration: currentTransitionDuration,
        },
        {
          id: 'nextMonth',
          month: nextMonth,
          year: nextMonthYear,
          transform: nextTransform,
          transitionDuration: nextTransitionDuration,
        },
      ];

      return (
        <>
          {months.map((m) => {
            return (
              <CalendarGrid
                key={m.id}
                style={{
                  transform: m.transform,
                  transitionDuration: m.transitionDuration,
                }}
                className="calendar-grid-days"
              >
                <DaysLabel />
                <Days
                  selected={selected}
                  month={m.month}
                  year={m.year}
                  today={today}
                  onClickCell={onClickCell}
                  showOuterDays={showOuterDays}
                />
              </CalendarGrid>
            );
          })}
        </>
      );
    }
    default:
      throw new Error(`Invalid view: ${view}.`);
  }
}

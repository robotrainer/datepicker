import { useState, useEffect, useRef } from 'react';

import {
  isDate,
  isDateString,
  isSameDay,
  getNextMonth,
  getPreviousMonth,
  getNextYears,
  getPreviousYears,
} from '../utils/date-calendar';

import { localeData, allViews, allViewsArray } from '../constants';

export default function useCalendar(
  value,
  onChange,
  locale,
  viewProps,
  maxDetail = 'days',
  minDetail = 'years',
  animationDuration = 200,
  onCellClick = () => {}
) {
  const [dateState, setDateState] = useState({
    selected: null,
    month: null,
    year: null,
    today: null,
    locale: null,
  });
  const [viewState, setViewState] = useState(null);

  const pressureTimeout = useRef(null);
  const pressureTimer = useRef(null);

  const isClickPrevious = useRef(false);
  const isClickNext = useRef(false);

  const [nextAnimation, setNextAnimation] = useState(false);
  const [previousAnimation, setPreviousAnimation] = useState(false);

  const view = getView(viewProps || viewState, minDetail, maxDetail);

  const views = getLimitedViews(minDetail, maxDetail);

  useEffect(() => {
    setDateState({
      ...resolveStateFromProp(),
      today: new Date(),
      locale: localeData[locale] || localeData['ru'],
    });
  }, []);

  function sleep(time) {
    return new Promise((resolve) => setTimeout(resolve, time));
  }

  function resolveStateFromDate(date) {
    const isDateObject = isDate(date);
    const isDateStr = isDateString(date);

    let _date = new Date();
    let selected = null;

    if (isDateObject) {
      _date = date;
      selected = date;
    }

    if (isDateStr) {
      _date = new Date(date);
      selected = new Date(date);
    }

    return {
      selected,
      month: +_date.getMonth() + 1,
      year: _date.getFullYear(),
    };
  }

  function resolveStateFromProp() {
    return resolveStateFromDate(value);
  }

  function handlePressure(fn) {
    if (typeof fn === 'function') {
      fn();
      pressureTimeout.current = setTimeout(() => {
        pressureTimer.current = setInterval(fn, 100);
      }, 500);
    }
  }

  function clearPressureTimer() {
    pressureTimer.current && clearInterval(pressureTimer.current);
    pressureTimeout.current && clearTimeout(pressureTimeout.current);
  }

  function gotoPreviousMonth() {
    setDateState((dateState) => ({
      ...dateState,
      ...getPreviousMonth(dateState.month, dateState.year),
    }));
  }

  function gotoNextMonth() {
    setDateState((dateState) => ({
      ...dateState,
      ...getNextMonth(dateState.month, dateState.year),
    }));
  }

  function gotoPreviousYear() {
    setDateState((dateState) => ({
      ...dateState,
      year: dateState.year - 1,
    }));
  }

  function gotoNextYear() {
    setDateState((dateState) => ({
      ...dateState,
      year: dateState.year + 1,
    }));
  }

  function gotoPreviousYears() {
    setDateState((dateState) => ({
      ...dateState,
      year: getPreviousYears(dateState.year),
    }));
  }

  function gotoNextYears() {
    setDateState((dateState) => ({
      ...dateState,
      year: getNextYears(dateState.year),
    }));
  }

  function isTouch() {
    return (
      'ontouchstart' in window ||
      (window.DocumentTouch && document instanceof window.DocumentTouch) ||
      navigator.maxTouchPoints > 0 ||
      window.navigator.msMaxTouchPoints > 0
    );
  }

  function onClickPrevious(ev) {
    // ev && ev.preventDefault();
    if (isClickNext.current) return;
    if (isTouch() && ev.type === 'mousedown') return;

    if (!isClickPrevious.current) {
      isClickPrevious.current = true;

      setPreviousAnimation(true);

      sleep(animationDuration).then(() => {
        switch (view) {
          case allViews.YEARS: {
            // handlePressure(gotoPreviousYears);
            gotoPreviousYears();
            break;
          }
          case allViews.MONTHS: {
            // handlePressure(gotoPreviousYear);
            gotoPreviousYear();
            break;
          }
          case allViews.DAYS: {
            // handlePressure(gotoPreviousMonth);
            gotoPreviousMonth();
            break;
          }
        }

        setPreviousAnimation(false);

        isClickPrevious.current = false;
      });
    }
  }

  function onClickNext(ev) {
    // ev && ev.preventDefault();
    if (isClickPrevious.current) return;
    if (isTouch() && ev.type === 'mousedown') return;

    if (!isClickNext.current) {
      isClickNext.current = true;

      setNextAnimation(true);

      sleep(animationDuration).then(() => {
        switch (view) {
          case allViews.YEARS: {
            // handlePressure(gotoNextYears);
            gotoNextYears();
            break;
          }
          case allViews.MONTHS: {
            // handlePressure(gotoNextYear);
            gotoNextYear();
            break;
          }
          case allViews.DAYS: {
            // handlePressure(gotoNextMonth);
            gotoNextMonth();
            break;
          }
        }

        setNextAnimation(false);

        isClickNext.current = false;
      });
    }
  }

  function onClickCalendarNav() {
    if (isClickNext.current || isClickPrevious.current) return;

    drillUp();
  }

  function getLimitedViews(minDetail, maxDetail) {
    return allViewsArray.slice(
      allViewsArray.indexOf(minDetail),
      allViewsArray.indexOf(maxDetail) + 1
    );
  }

  function isViewAllowed(view, minDetail, maxDetail) {
    const views = getLimitedViews(minDetail, maxDetail);

    return views.indexOf(view) !== -1;
  }

  function getView(view, minDetail, maxDetail) {
    if (!view) {
      return maxDetail;
    }

    if (isViewAllowed(view, minDetail, maxDetail)) {
      return view;
    }

    return maxDetail;
  }

  function drillDown() {
    const nextView = views[views.indexOf(view) + 1];
    if (nextView) {
      setViewState(nextView);
    }
  }

  function drillUp() {
    const nextView = views[views.indexOf(view) - 1];
    setViewState(nextView);
  }

  function onClickCell(date) {
    return (ev) => {
      ev && ev.preventDefault();
      if (isClickNext.current || isClickPrevious.current) return;

      const { selected } = dateState;

      const isSelected = selected && isSameDay(date, selected);

      if (!isSelected) {
        setDateState((dateState) => ({
          ...dateState,
          ...resolveStateFromDate(date),
        }));
      }

      if (!viewProps && (view === allViews.MONTHS || view === allViews.YEARS)) {
        drillDown();
      }

      if (!isSelected && typeof onChange === 'function') {
        onChange(date);
      }

      onCellClick({ date, source: view, isSelected });
    };
  }

  return {
    dateState,
    view,
    nextAnimation,
    previousAnimation,
    onClickCell,
    onClickPrevious,
    onClickNext,
    clearPressureTimer,
    onClickCalendarNav,
  };
}

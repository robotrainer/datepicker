import { useState, useRef, useEffect } from 'react';

import {
  isDate,
  isDateString,
  getDateDMY,
  getTimeDate,
} from '../widgets/common/Calendar/utils/date-calendar';

export default function useDatePicker({
  valueProps,
  onChange = () => {},
  calendar,
  dateFormat,
  time,
  defaultTime,
  showOnClick,
  showOnFocus,
  isOpenProps,
  onCloseProps = () => {},
}) {
  const [inputValue, setInputValue] = useState('');
  const [date, setDate] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [oldDate, setOldDate] = useState(null);
  const [nextStep, setNextStep] = useState(false);

  const isInputChanged = useRef(false);

  const selectedDate = date && getDateFormat(dateFormat, date, calendar, time);

  useEffect(() => {
    resolveStateFromProps();
  }, []);

  useEffect(() => {
    isOpenProps ? onOpen() : onClose();
  }, [isOpenProps]);

  function resolveStateFromDate(value) {
    const isDateObject = isDate(value);
    const isDateStr = isDateString(value);
    const isValidDate = isDateObject || isDateStr;

    let _date = new Date();
    let inputVal = '';

    if (isDateObject) {
      _date = value;
    } else if (isDateStr) {
      _date = new Date(value);
    }

    const timeRegexp = /^([01][0-9]|2[0-3]):([0-5][0-9])$/;
    if (defaultTime) {
      const match = defaultTime.match(timeRegexp);
      if (match) {
        _date.setHours(match[1], match[2]);
      } else {
        throw new Error(`Invalid defaultTime "${defaultTime}"`);
      }
    }

    _date.setSeconds(0);

    if (isValidDate) {
      inputVal = getDateFormat(dateFormat, _date, calendar, time);
    }

    setInputValue(inputVal);
    setDate(_date);
    setOldDate(_date);
  }

  function resolveStateFromProps() {
    resolveStateFromDate(valueProps);
  }

  function getDateFormat(format, value, withCalendar, withTime) {
    let dateString;

    // TODO дописать другие форматы
    switch (format) {
      case 'DD.MM.YYYY': {
        dateString = getDateDMY(value);
        break;
      }
      case 'DD-MM-YYYY': {
        dateString = getDateDMY(value, '-');
        break;
      }
      case 'DD/MM/YYYY': {
        dateString = getDateDMY(value, '/');
        break;
      }
      // case "MMMM": {
      //   break;
      // }
      // case "D MMMM YYYY": {
      //   break;
      // }
      // case "MM.YYYY": {
      //   break;
      // }
      default: {
        dateString = getDateDMY(value);
      }
    }

    const timeString = getTimeDate(value);

    const isFullDate = withCalendar && withTime;

    return isFullDate
      ? `${dateString} ${timeString}`
      : withCalendar
      ? dateString
      : timeString;
  }

  function onChangeManually() {
    const dateRegexp =
      /(\d{0,2})[\/.-]?(\d{0,2})[\/.-]?(\d{0,4})\s?(\d{0,2}):?(\d{0,2}):?(\d{0,2})/;

    let newDate;
    let newInputValue;

    const match = inputValue.match(dateRegexp);

    if (match && match[0]) {
      newDate = new Date(
        match[3], // year
        match[2] - 1, // monthIndex
        match[1], // day
        match[4], // hours
        match[5], // minutes
        match[6] //seconds
      );

      newInputValue = getDateFormat(dateFormat, newDate, calendar, time);
    } else {
      newDate = new Date();
      newInputValue = getDateFormat(dateFormat, newDate, calendar, time);
    }

    setDate(newDate);
    setInputValue(newInputValue);

    onChange(newDate);
  }

  function onOpen() {
    if (!isOpen) {
      setIsOpen(true);
    }
  }

  function onClose() {
    if (isOpen) {
      setIsOpen(false);
      onCloseProps();
    }
  }

  function onCellClick(value) {
    let newDate;
    if (value) {
      const hours = date ? date.getHours() : 0;
      const minutes = date ? date.getMinutes() : 0;

      newDate = new Date(value);

      newDate.setHours(hours, minutes, 0);
    }

    const newValue = getDateFormat(dateFormat, newDate || date, calendar, time);
    setInputValue(newValue);

    setOldDate(newDate || date);

    onChange(newDate || date);
  }

  function onAcceptClick(value) {
    onCellClick(value);

    onClose();
  }

  function onCancelClick() {
    setDate(oldDate);
    onClose();

    // после завершения анимации закрытия popup
    setTimeout(() => {
      setNextStep(false);
    }, 300);
  }

  function onDateChange(value) {
    const hours = date ? date.getHours() : 0;
    const minutes = date ? date.getMinutes() : 0;

    const newDate = new Date(value);

    newDate.setHours(hours, minutes, 0);

    setDate(newDate);
  }

  function onTimeChange(value, mode) {
    setDate(value);

    if (mode === 'web') {
      const newValue = getDateFormat(dateFormat, value, calendar, time);
      setInputValue(newValue);

      setOldDate(value);

      onChange(value);
    }
  }

  function onInputFocus() {
    if (showOnFocus) {
      onOpen();
    }
  }

  function onInputClick() {
    if (showOnClick) {
      onOpen();
    }
  }

  function onInputChange(ev, val) {
    if (!showOnFocus || !showOnClick) {
      isInputChanged.current = true;
      setInputValue(val);
    }
  }

  function onInputChangeManually(ev) {
    if ((!showOnFocus || !showOnClick) && isInputChanged.current) {
      onChangeManually();
      isInputChanged.current = false;
    }
  }

  function onBack() {
    setNextStep(false);
  }

  function onNext() {
    setNextStep(true);
  }

  return {
    date,
    inputValue,
    selectedDate,
    isOpen,
    nextStep,
    onInputFocus,
    onInputClick,
    onInputChange,
    onInputChangeManually,
    onDateChange,
    onTimeChange,
    onOpen,
    onClose,
    onCellClick,
    onCancelClick,
    onAcceptClick,
    onNext,
    onBack,
  };
}

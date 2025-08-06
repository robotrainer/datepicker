import React, { useEffect, useRef, useState } from 'react';

import '../../assets/styles/web-styles.scss';

import useDatePicker from '../hooks/useDatePicker';

import DatePickerInput from '../DatePickerInput';
import TimePicker from '../TimePicker';
import DatePickerPopup from './DatePickerPopup';

import Calendar from '../widgets/common/Calendar';
import Button from '../widgets/common/Calendar/Button';

const popupHeight = 340;

export default function DatePicker({
  value: valueProps,
  onChange = () => {},
  theme = 'light',
  calendar = true,
  locale,
  showOuterDays,
  renderCalendarHeader,
  view,
  maxDetail = 'days',
  minDetail = 'years',
  animationDuration,
  dateFormat = 'DD.MM.YYYY',
  time = false,
  defaultTime, // format HH:mm
  // timeFormat,
  label,
  placeholder = 'Выберете дату..',
  // showOnClick = true,
  // showOnFocus = true,
  // isOpen: isOpenProps = false,
  // onClose: onCloseProps = () => {},
  isButton = false,
  isRightPopup = false,
  isTopPopup = false,
  closeOnCellClick = false,
}) {
  const [openPicker, setOpenPicker] = useState(false);

  let showOnClick, showOnFocus;

  showOnClick = showOnFocus = !isButton;

  const {
    date,
    inputValue,
    isOpen,
    onInputFocus,
    onInputClick,
    onInputChange,
    onInputChangeManually,
    onDateChange,
    onTimeChange,
    onClose,
    onCellClick,
    onCancelClick,
  } = useDatePicker({
    valueProps,
    onChange,
    calendar,
    dateFormat,
    time,
    defaultTime,
    showOnClick: !isButton,
    showOnFocus: !isButton,
    isOpenProps: openPicker,
    onCloseProps: onClosePopup,
  });

  const datePickerInputRef = useRef(null);
  const [positionPopup, setPositionPopup] = useState({
    left: undefined,
    right: undefined,
    top: undefined,
    bottom: undefined,
  });

  useEffect(() => {
    if (datePickerInputRef.current && isOpen) {
      onResizeWindow();
    }
  }, [isOpen]);

  useEffect(() => {
    window.addEventListener('resize', onResizeWindow);

    return () => {
      window.removeEventListener('resize', onResizeWindow);
    };
  }, []);

  function getBoundingDatePickerInput(inputElement) {
    return inputElement.getBoundingClientRect();
  }

  function onResizeWindow() {
    const windowWidth = window.innerWidth;
    const rectInput = getBoundingDatePickerInput(datePickerInputRef.current);

    changePositionPopup(rectInput, windowWidth);
  }

  function changePositionPopup(rectInput, windowWidth) {
    setPositionPopup({
      top: isTopPopup
        ? rectInput.top + window.scrollY - popupHeight - 15
        : rectInput.bottom + window.scrollY + 15,
      left: !isRightPopup ? rectInput.left : undefined,
      right: isRightPopup ? windowWidth - rectInput.right : undefined,
    });
  }

  function onShowPopup(){
    setOpenPicker(true);
  };

  function onClosePopup() {
    setOpenPicker(false);
  };

  return (
    <div className={['date-picker', theme].filter((e) => e).join(' ')}>
      <label className="date-picker-label">
        {label && <span className="date-picker-label-text">{label}</span>}

        <DatePickerInput
          _ref={(elem) => (datePickerInputRef.current = elem)}
          theme={theme}
          value={inputValue}
          placeholder={placeholder}
          readonly={showOnFocus || showOnClick}
          onFocus={onInputFocus}
          onClick={onInputClick}
          onChange={onInputChange}
          onBlur={onInputChangeManually}
          onEnter={onInputChangeManually}
        />
      </label>

      {isButton && <Button className="date-picker-button" type="button" onClick={onShowPopup}>
        <span className='date-picker-button-icon'></span>
      </Button>}

      <DatePickerPopup
        style={{
          top: positionPopup.top,
          left: positionPopup.left,
          right: positionPopup.right,
        }}
        className={[
          isRightPopup && isTopPopup ? 'top-right' : '',
          !isRightPopup && isTopPopup ? 'top-left' : '',
          !isRightPopup && !isTopPopup ? 'bottom-left' : '',
          isRightPopup && !isTopPopup ? 'bottom-right' : '',
        ]
          .filter((e) => e)
          .join(' ')}
        theme={theme}
        opened={isOpen}
        onAfterClose={onCancelClick}
      >
        <div
          className={['date-picker-popup-wrapper', theme]
            .filter((e) => e)
            .join(' ')}
        >
          <div className="date-picker-popup-content">
            {calendar && (
              <div className="date-picker-popup-calendar">
                <Calendar
                  value={date}
                  onChange={onDateChange}
                  theme={theme}
                  locale={locale}
                  showOuterDays={showOuterDays}
                  renderCalendarHeader={renderCalendarHeader}
                  view={view}
                  maxDetail={maxDetail}
                  minDetail={minDetail}
                  animationDuration={animationDuration}
                  onCellClick={({ date, source, isSelected }) => {
                    if (!inputValue || !isSelected) {
                      onCellClick(date);
                    }

                    if (closeOnCellClick) {
                      if ((view && source === view) || source === maxDetail) {
                        onClose();
                      }
                    }
                  }}
                />
              </div>
            )}
            {time && (
              <TimePicker
                className="date-picker-popup-time"
                theme={theme}
                date={date}
                onChange={(date) => {
                  onTimeChange(date, 'web');
                }}
              />
            )}
          </div>
        </div>
      </DatePickerPopup>
    </div>
  );
}

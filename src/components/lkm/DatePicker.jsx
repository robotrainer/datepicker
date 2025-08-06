import React from 'react';

import '../../assets/styles/lkm-styles.scss';

import useDatePicker from '../hooks/useDatePicker';

import DatePickerInput from '../DatePickerInput';
import TimePicker from '../TimePicker';
import DatePickerPopup from './DatePickerPopup';

import Button from '../widgets/common/Calendar/Button';
import Chevron from '../widgets/common/Calendar/Chevron';
import Calendar from '../widgets/common/Calendar';

export default function DatePicker({
  value: valueProps,
  onChange = () => {},
  theme = 'light',
  calendar = true,
  locale,
  showOuterDays,
  renderCalendarHeader,
  view,
  maxDetail,
  minDetail,
  animationDuration,
  dateFormat = 'DD.MM.YYYY',
  time = false,
  defaultTime, // format HH:mm
  // timeFormat,
  label,
  placeholder = 'Выберете дату..',
  showOnClick = true,
  showOnFocus = true,
  isOpen: isOpenProps = false,
  onClose: onCloseProps = () => {},
  showPopupHeader = true,
}) {
  const {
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
    onCancelClick,
    onAcceptClick,
    onNext,
    onBack,
  } = useDatePicker({
    valueProps,
    onChange,
    calendar,
    dateFormat,
    time,
    defaultTime,
    showOnClick,
    showOnFocus,
    isOpenProps,
    onCloseProps,
  });

  const isFullDatePicker = calendar && time;

  return (
    <div className={['date-picker', theme].filter((e) => e).join(' ')}>
      <label className="date-picker-label">
        {label && <span className="date-picker-label-text">{label}</span>}

        <DatePickerInput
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

      <DatePickerPopup
        theme={theme}
        opened={isOpen}
        onAfterClose={onCancelClick}
      >
        <div
          className={['date-picker-popup-wrapper', theme]
            .filter((e) => e)
            .join(' ')}
        >
          {nextStep && (
            <Button className="date-picker-popup-back-button" onClick={onBack}>
              <Chevron className="back-button-chevron" />
            </Button>
          )}

          {showPopupHeader ? (
            <div className="date-picker-popup-header">
              <span className="date-picker-popup-header-text">
                {`Выбрано: ${selectedDate}`}
              </span>
            </div>
          ) : (
            <div className="date-picker-popup-empty-header"></div>
          )}

          <div className="date-picker-popup-content">
            {(isFullDatePicker && !nextStep) ||
            (!isFullDatePicker && calendar) ? (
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
                />
              </div>
            ) : null}

            {(isFullDatePicker && nextStep) || (!isFullDatePicker && time) ? (
              <TimePicker
                className="date-picker-popup-time"
                theme={theme}
                date={date}
                onChange={onTimeChange}
                parentClassNameStopScroll="drawer-content-wrapper"
              />
            ) : null}
          </div>

          <div className="date-picker-popup-buttons">
            {isFullDatePicker && !nextStep ? (
              <Button
                className="date-picker-popup-button accept-button"
                onClick={onNext}
              >
                Дальше
              </Button>
            ) : null}

            {!isFullDatePicker || (isFullDatePicker && nextStep) ? (
              <>
                <Button
                  className="date-picker-popup-button accept-button"
                  onClick={() => onAcceptClick()}
                >
                  Применить
                </Button>

                <Button
                  className="date-picker-popup-button cancel-button"
                  onClick={onCancelClick}
                >
                  Закрыть
                </Button>
              </>
            ) : null}
          </div>
        </div>
      </DatePickerPopup>
    </div>
  );
}

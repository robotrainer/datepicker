import React, {useRef, useEffect, useState } from 'react';

const DatePickerInput = ({
  id,
  style,
  className,
  theme = "light",
  error,
  _ref,
  value,
  checked,
  defaultValue,
  placeholder,
  type,
  autoComplete,
  maxLength,
  max,
  min,
  readonly,

  onChange,
  onFocus,
  onBlur,
  onClick,
  onKeyDown,
  onEnter,
  onMouseDown,
  onBackspace,
  onTouchStart,

  unmount,
}) => {
  const [elemHadFocus, setFocused] = useState(false);
  const elemRef = useRef(null);

  useEffect(() => {
    if (
      elemRef.current &&
      elemHadFocus &&
      document.activeElement !== elemRef.current
    ) {
      elemRef.current.focus();
    }

    return () => {
      unmount(elemRef.current, { id });
    };
  }, [elemHadFocus, unmount]);

  const handleRef = (elem) => {
    if (elem) {
      elemRef.current = elem;
      _ref(elem);
    }
  };

  return (
    <input
      ref={handleRef}
      id={id}
      type={type}
      className={["date-picker-input", theme, className, error ? 'error' : ''].filter((x) => x).join(' ')}
      style={style}
      defaultValue={defaultValue}
      value={value}
      placeholder={placeholder}
      autoComplete={autoComplete || 'off'}
      maxLength={maxLength}
      max={max}
      min={min}
      checked={checked}
      readOnly={readonly}
      onChange={(ev) => {
        onChange(ev, ev.target.value);
      }}
      onFocus={(ev) => {
        setFocused(true);
        onFocus(ev);
      }}
      onBlur={(ev) => {
        setFocused(false);
        onBlur(ev);
      }}
      onClick={onClick}
      onKeyDown={(ev) => {
        switch (ev.key) {
          case 'Enter':
            onEnter(ev);
            break;
          case 'Backspace':
            onBackspace(ev);
            break;
        }
        onKeyDown(ev);
      }}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
    />
  );
};

DatePickerInput.defaultProps = {
  autoComplete: false,
  type: 'text',
  _ref: () => {},
  onChange: () => {},
  onKeyDown: () => {},
  onFocus: () => {},
  onEnter: () => {},
  onBackspace: () => {},
  onBlur: () => {},
  unmount: () => {},
};

export default React.memo(DatePickerInput);

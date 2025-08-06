import React from 'react';

import ScrollerWheel from '../widgets/common/ScrollerWheel';

export default function TimePicker({
  style,
  className,
  theme = 'light',
  date,
  onChange = () => {},
  sizeH,
  sizeW,
  fontSize,
  fontWeight,
  parentClassNameStopScroll,
}) {
  const hours = Array.from(Array(24).keys());
  const minutes = Array.from(Array(60).keys());

  const onTimeChanged = (type, value) => {
    const newDate = new Date(date);

    if (type === 'hours') {
      newDate.setHours(value);
    }

    if (type === 'minutes') {
      newDate.setMinutes(value);
    }

    onChange(newDate);
  };

  return (
    <div
      style={style}
      className={['time-picker', theme, className].filter((e) => e).join(' ')}
    >
      <ScrollerWheel
        type="hours"
        theme={theme}
        wheelItems={hours}
        value={date && date.getHours()}
        onChange={onTimeChanged}
        sizeH={sizeH}
        sizeW={sizeW}
        fontSize={fontSize}
        fontWeight={fontWeight}
        parentClassNameStopScroll={parentClassNameStopScroll}
      />
      <ScrollerWheel
        type="minutes"
        theme={theme}
        wheelItems={minutes}
        value={date && date.getMinutes()}
        onChange={onTimeChanged}
        sizeH={sizeH}
        sizeW={sizeW}
        fontSize={fontSize}
        fontWeight={fontWeight}
        parentClassNameStopScroll={parentClassNameStopScroll}
      />
    </div>
  );
}

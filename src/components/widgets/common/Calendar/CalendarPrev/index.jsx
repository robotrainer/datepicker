import React, { useContext } from 'react';

import { CalendarContext } from '../Context';

import Button from '../Button';
import Chevron from '../Chevron';

export default function CalendarPrev({ style, className }) {
  const {
    onClickPrevious,
    clearPressureTimer,
  } =useContext(CalendarContext);

  return (
    <Button
      style={style}
      className={['calendar-arrow', className].filter((e) => e).join(' ')}
      onMouseDown={onClickPrevious}
      onMouseUp={clearPressureTimer}
      onMouseLeave={clearPressureTimer}
      onTouchStart={onClickPrevious}
      onTouchEnd={clearPressureTimer}
    >
      <Chevron className="arrow-chevron" />
    </Button>
  );
}

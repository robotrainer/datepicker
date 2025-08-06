import React, { useContext } from 'react';

import { CalendarContext } from '../Context';

import Button from '../Button';
import Chevron from '../Chevron';

export default function CalendarNext({ style, className }) {
  const { onClickNext, clearPressureTimer } = useContext(CalendarContext);

  return (
    <Button
      style={style}
      className={['calendar-arrow', className].filter((e) => e).join(' ')}
      onMouseDown={onClickNext}
      onMouseUp={clearPressureTimer}
      onMouseLeave={clearPressureTimer}
      onTouchStart={onClickNext}
      onTouchEnd={clearPressureTimer}
    >
      <Chevron className="arrow-chevron" toRight={true} />
    </Button>
  );
}

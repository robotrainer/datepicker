import React, { useEffect, useRef } from 'react';

export default function ScrollerWheel({
  className,
  theme = "light",
  sizeH = 40,
  sizeW = 60,
  fontSize = 20,
  fontWeight = 500,
  type,
  wheelItems = [],
  value,
  onChange = () => {},
  parentClassNameStopScroll,
}) {
  const ulRef = useRef(null);
  const position = useRef(value ? -value * sizeH : 0);
  const offset = useRef(0);
  const previousY = useRef(null);
  const dragging = useRef(false);

  const _style = {
    '--scroller-wheel-item-height': `${sizeH}px`,
    '--scroller-wheel-item-width': `${sizeW}px`,
    '--scroller-wheel-item-font-size': `${fontSize}px`,
    '--scroller-wheel-item-font-weight': `${fontWeight}`,
  };

  useEffect(() => {
    if (ulRef.current) {
      setPosition();
    }
  }, []);

  useEffect(() => {
    let selectedPosition = -value * sizeH;

    if (!dragging.current && position.current !== selectedPosition) {
      position.current = selectedPosition;
      setPosition();
    }
  }, [value]);

  function setPosition() {
    let itemPosition = `
     will-change: 'transform';
     transition: transform ${Math.abs(offset.current) / 100 + 0.1}s;
     transform: translateY(${position.current}px)
   `;

    ulRef.current.style.cssText = itemPosition;
  }

  // TODO переделать отключение скролла у родителя
  function stopParentScroll(className, stop) {
    const element = document.querySelector(`.${className}`);
    if (element) {
      element.style.overflow = stop ? 'hidden' : '';
    }
  }

  function onMouseDown(event) {
    previousY.current = event.touches
      ? event.touches[0].clientY
      : event.clientY;
    dragging.current = true;

    stopParentScroll(parentClassNameStopScroll, true);

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('touchmove', onMouseMove);
    window.addEventListener('touchend', onMouseUp);
  }

  function onMouseMove(event) {
    const clientY = event.touches ? event.touches[0].clientY : event.clientY;
    offset.current = clientY - previousY.current;

    const maxPosition = -wheelItems.length * sizeH;
    const _position = position.current + offset.current;
    position.current = Math.max(maxPosition, Math.min(sizeH, _position));
    previousY.current = event.touches
      ? event.touches[0].clientY
      : event.clientY;
    setPosition();
  }

  function onMouseUp() {
    const maxPosition = -(wheelItems.length - 1) * sizeH;
    const rounderPosition =
      Math.round((position.current + offset.current * 5) / sizeH) * sizeH;
    const finalPosition = Math.max(maxPosition, Math.min(0, rounderPosition));

    dragging.current = false;
    position.current = finalPosition;

    stopParentScroll(parentClassNameStopScroll, false);

    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
    window.removeEventListener('touchmove', onMouseMove);
    window.removeEventListener('touchend', onMouseUp);

    setPosition();
    onChange(
      type,
      (finalPosition < 0 ? -finalPosition : finalPosition) / sizeH
    );
  }

  function onWheel(e) {
    if (e.deltaY < 0) {
      position.current = position.current - sizeH;
    }
    if (e.deltaY > 0) {
      position.current = position.current + sizeH;
    }
    onMouseUp();
  }

  function zeroPad(value, length) {
    return `${value}`.padStart(length, '0');
  }

  return (
    <div
      style={{ ..._style }}
      className={['scroller-wheel', theme, className]
        .filter((e) => e)
        .join(' ')}
    >
      <div
        className="scroller-wheel-wrapper"
        onMouseDown={onMouseDown}
        onTouchStart={onMouseDown}
        onWheel={onWheel}
      >
        <ul ref={ulRef} className="scroller-wheel-items">
          {wheelItems.map((item) => (
            <li key={item} className="scroller-wheel-item">
              {zeroPad(item, 2)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import React, { useRef } from 'react';

const Button = ({
  className,
  style,
  disabled,
  title,
  _ref,

  onClick,
  onContextMenu,
  onTouchStart,
  onTouchCancel,
  onTouchEnd,
  onTouchMove,
  onMouseDown,
  onMouseEnter,
  onMouseLeave,
  onMouseUp,
  children,
}) => {
  const elemRef = useRef(null);

  const handleRef = (elem) => {
    if (elem) {
      elemRef.current = elem;
      _ref(elem);
    }
  };

  return (
    <button
      ref={handleRef}
      title={title}
      draggable={false}
      className={['calendar-button', className].filter((x) => x).join(' ')}
      style={style}
      disabled={disabled}
      onClick={(ev) => onClick(ev)}
      onContextMenu={(ev) => onContextMenu(ev)}
      onTouchStart={(ev) => onTouchStart(ev)}
      onTouchCancel={onTouchCancel}
      onTouchEnd={onTouchEnd}
      onTouchMove={onTouchMove}
      onMouseDown={(ev) => onMouseDown(ev)}
      onMouseEnter={(ev) => onMouseEnter(ev)}
      onMouseLeave={(ev) => onMouseLeave(ev)}
      onMouseUp={onMouseUp}
    >
      {children}
    </button>
  );
};

Button.defaultProps = {
  _ref: () => {},
  onClick: () => {},
  onContextMenu: () => {},
  onTouchStart: () => {},
  onTouchCancel: () => {},
  onTouchEnd: () => {},
  onTouchMove: () => {},
  onMouseDown: () => {},
  onMouseEnter: () => {},
  onMouseLeave: () => {},
  onMouseUp: () => {},
};

export default React.memo(Button);

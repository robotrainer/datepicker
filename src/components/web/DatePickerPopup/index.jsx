import React, { useEffect, useState } from 'react';

import { createPortal } from 'react-dom';

import ClickOutsideProvider from '../../widgets/shared/ClickOutside';

export default function DatePickerPopup({
  style,
  className,
  theme = 'light',
  animated = true,
  animationDuration = 150,
  opened,
  onAfterClose = () => {},
  children,
}) {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const showContent = [isOpening, isOpen, isClosing].some((x) => x);

  useEffect(() => {
    opened ? open() : close();
  }, [opened]);

  function sleep(time) {
    return new Promise((resolve) => setTimeout(resolve, time));
  }

  const open = () => {
    if (!isOpen) {
      setIsOpening(true);
      sleep(animationDuration).then(() => {
        setIsOpen(true);
        setIsOpening(false);
      });
    }
  };

  const close = (ev) => {
    if (isOpen) {
      setIsOpening(false);
      setIsClosing(true);
      setIsOpen(false);
      sleep(animationDuration).then(() => {
        setIsClosing(false);

        if (ev) {
          onAfterClose();
        }
      });
    }
  };

  return createPortal(
    <div
      style={{
        transitionDuration: animated ? `${animationDuration}ms` : undefined,
        ...style,
      }}
      className={['date-picker-popup', theme, isOpen ? 'opened' : '', className]
        .filter((e) => e)
        .join(' ')}
    >
      {showContent && (
        <ClickOutsideProvider
          className="date-picker-popup-outside"
          onOutOutSideClick={close}
        >
          {children}
        </ClickOutsideProvider>
      )}
    </div>,
    document.body
  );
}

import React from 'react';

import { createPortal } from 'react-dom';

import Drawer from '../../widgets/shared/Drawer';

export default function DatePickerPopup({
  style,
  className,
  theme = "light",
  opened,
  onAfterClose,
  children,
}) {
  return createPortal(
    <Drawer
      style={style}
      className={['date-picker-popup-content', theme, className]
        .filter((x) => x)
        .join(' ')}
      open={opened}
      backdrop
      portalTo={document.body}
      size="80%"
      onAfterClose={onAfterClose}
    >
      <Drawer.Body>{children}</Drawer.Body>
    </Drawer>,
    document.body
  );
}

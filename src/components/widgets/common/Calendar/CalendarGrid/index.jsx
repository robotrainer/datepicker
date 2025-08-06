import React from "react";

export default function CalendarGrid({ style, className, children }) {
  return (
    <div
      style={style}
      className={['calendar-grid', className].filter((e) => e).join(' ')}
    >
      {children}
    </div>
  );
}

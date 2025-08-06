import React from "react";

export default function Chevron({ style, className, toRight }) {
  return (
    <svg
      style={style}
      className={[toRight ? 'to-right' : '', className]
        .filter((x) => x)
        .join(' ')}
      viewBox="0 0 24 24"
    >
      <path d="M8.89299 12.7072C8.50247 12.3166 8.50247 11.6835 8.89299 11.2929L13.693 6.49294C14.0835 6.10242 14.7167 6.10242 15.1072 6.49294C15.4977 6.88347 15.4977 7.51663 15.1072 7.90716L11.0143 12L15.1072 16.0929C15.4977 16.4835 15.4977 17.1166 15.1072 17.5072C14.7167 17.8977 14.0835 17.8977 13.693 17.5072L8.89299 12.7072Z" />
    </svg>
  );
}

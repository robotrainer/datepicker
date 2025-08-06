import React, { Component } from 'react';

export default class Backdrop extends Component {
  render() {
    return (
      <div
        onClick={(ev) => {
          ev.stopPropagation();
          this.props.onClick(ev);
        }}
        className={[
          'backdrop',
          this.props.className,
          this.props.open ? 'show' : null,
          this.props.animated ? 'animated' : null,
        ]
          .filter((x) => x)
          .join(' ')}
      />
    );
  }
}

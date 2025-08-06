import React, { Component } from 'react';

export default class Wrapper extends Component {
  render() {
    return (
      <div
        style={{
          [{
            bottom: 'top',
            top: 'bottom',
            left: 'right',
            right: 'left',
          }[this.props.side]]: `calc(100% - ${this.props.size})`,
          ...this.props.style,
        }}
        className={[
          'drawer',
          this.props.className,
          this.props.open ? 'opened' : null,
          this.props.opening ? 'opening' : null,
          this.props.animated ? 'animated' : null,
          this.props.side,
        ]
          .filter((x) => x)
          .join(' ')}
      >
        {this.props.children}
      </div>
    );
  }
}

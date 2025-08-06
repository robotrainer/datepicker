import React, { Component } from 'react';

export default class Body extends Component {
  render() {
    return (
      <div
        className={['drawer-content-wrapper', this.props.className]
          .filter((x) => x)
          .join(' ')}
        onClick={(e) => e.stopPropagation()}
      >
        {this.props.children}
      </div>
    );
  }
}

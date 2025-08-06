import React, { Component } from 'react';

import { DrawerContext } from '../Context';

export default class CloseButton extends Component {
  static contextType = DrawerContext;

  render() {
    return (
      <a onClick={this.context.close} className="drawer-close-btn">
        <svg viewBox="0 0 16 16">
          <path d="M14,9H9v5H7V9H2V7H7V2H9V7h5V9Z" />
        </svg>
      </a>
    );
  }
}

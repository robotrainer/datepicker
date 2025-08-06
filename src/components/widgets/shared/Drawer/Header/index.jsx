import React, { Component } from 'react';
import CloseButton from '../CloseButton';

import { DrawerContext } from '../Context';

export default class Header extends Component {
  static contextType = DrawerContext;

  render() {
    return (
      <div
        className={[`drawer-header`, this.props.side]
          .filter((x) => x)
          .join(' ')}
      >
        <div className="drawer-header-title">{this.props.children}</div>
        {this.props.closeButton && <CloseButton />}
      </div>
    );
  }
}

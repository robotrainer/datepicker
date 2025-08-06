import React, { PureComponent } from 'react';

import { DrawerContext } from '../Context';

export default class index extends PureComponent {
  constructor(props) {
    super(props);
  }

  render() {
    return (
      <DrawerContext.Consumer>
        {({ side, close }) => (
          <div
            // onTouchStart={this.touchHandler}
            onClick={close}
            class={`line-drag ${side}`}
          ></div>
        )}
      </DrawerContext.Consumer>
    );
  }
}

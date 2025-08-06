import styles from '../resizable.module.scss';
import React, { Component } from 'react';
import ResizableContext from '../ResizableContext';
import Top from './Top';
import Right from './Right';
import Bottom from './Bottom';
import Left from './Left';

class Resizer extends Component {
  static defaultProps = {
    className: '',
  };

  render() {
    return (
      <ResizableContext.Consumer>
        {({ mouseDownHandler }) => {
          return (
            <div
              onMouseDown={mouseDownHandler}
              onTouchStart={mouseDownHandler}
              data-resizer-type={this.props.resizerType || 'custom-resizer'}
              className={`${styles.resizer} ${styles[this.props.resizerType]} ${
                this.props.className
              }`}
            >
              {this.props.children}
            </div>
          );
        }}
      </ResizableContext.Consumer>
    );
  }
}

export default Object.assign(Resizer, {
  Top,
  Right,
  Bottom,
  Left,
});

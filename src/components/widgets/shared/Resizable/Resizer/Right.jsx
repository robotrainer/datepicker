import React, { Component } from 'react';
import Resizer from './Resizer';

export default class Right extends Component {
  static defaultProps = {
    className: '',
  };

  render() {
    return (
      <Resizer resizerType="resizer-r" className={this.props.className}>
        {this.props.children}
      </Resizer>
    );
  }
}

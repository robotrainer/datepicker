import React, { Component } from 'react';
import Resizer from './Resizer';

export default class Left extends Component {
  static defaultProps = {
    className: '',
  };

  render() {
    return (
      <Resizer resizerType="resizer-l" className={this.props.className}>
        {this.props.children}
      </Resizer>
    );
  }
}

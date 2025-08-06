import React, { Component } from 'react';
import Resizer from './Resizer';

export default class Bottom extends Component {
  static defaultProps = {
    className: '',
  };

  render() {
    return (
      <Resizer resizerType="resizer-b" className={this.props.className}>
        {this.props.children}
      </Resizer>
    );
  }
}

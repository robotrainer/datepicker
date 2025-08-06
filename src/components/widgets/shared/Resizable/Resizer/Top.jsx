import React, { Component } from 'react';
import Resizer from './Resizer';

export default class Top extends Component {
  static defaultProps = {
    className: '',
  };

  render() {
    return (
      <Resizer resizerType="resizer-t" className={this.props.className}>
        {this.props.children}
      </Resizer>
    );
  }
}

import React, { Component } from 'react';

export const ClickOutsideContext = React.createContext();

export default class ClickOutsideProvider extends Component {
  static defaultProps = {
    onOutOutSideClick: () => {},
  };

  constructor(props) {
    super(props);
    this.wrapperRef = React.createRef();
    this.listeners = [];
  }

  componentDidMount() {
    document.addEventListener('mousedown', this.handleClickOutside);
  }

  componentWillUnmount() {
    document.removeEventListener('mousedown', this.handleClickOutside);
  }

  handleClickOutside = (event) => {
    const isIntoWrapper = this.wrapperRef?.current?.contains(event.target);
    const isIntoDatepicker = event.target.closest('.datepicker');
    if (isIntoDatepicker) return;
    if (!isIntoWrapper) {
      this.listeners.forEach((fn) => fn(event));
      this.props.onOutOutSideClick(event);
    }
  };

  render() {
    return (
      <div
        style={this.props.style}
        className={[this.props.className].filter((x) => x).join(' ')}
        ref={this.wrapperRef}
      >
        <ClickOutsideContext.Provider
          value={{
            onOutOutSideClick: (fn) => this.listeners.push(fn),
          }}
        >
          {this.props.children}
        </ClickOutsideContext.Provider>
      </div>
    );
  }
}

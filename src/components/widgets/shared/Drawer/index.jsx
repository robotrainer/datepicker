import React, { Component } from 'react';

// TODO remove me
import './Drawer.module.scss';
import './Header/Header.module.scss';
import './CloseButton/CloseButton.module.scss';

import Resizable from '../Resizable';

import styles from './Drawer.module.scss';
import LineDrag from './LineDrag';
import Header from './Header';
import CloseButton from './CloseButton';
import Body from './Body';
import Wrapper from './Wrapper';
import Backdrop from './Backdrop';

import { DrawerContext } from './Context';

class Drawer extends Component {
  static defaultProps = {
    className: '',
    style: {},
    open: false,
    side: 'bottom',
    animated: true,
    backdrop: false,
    size: '50%',
    Header: null,
    lineDrag: false,
    swipes: false,
    onBeforeOpen: () => true,
    onAfterOpen: () => {},
    onBeforeClose: () => true,
    onAfterClose: () => {},
  };

  constructor(props) {
    super(props);

    this.bodyOverflowValue = null;

    this.state = {
      open: false,
      opening: false,
      closing: false,
    };
  }

  componentDidMount() {
    this.bodyOverflowValue = window.document.body.style.overflow;
    this.initState();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.open != this.props.open) {
      this.initState();
    }
  }

  initState = () => {
    this.props.open ? this.open() : this.close();
  };

  close = () => {
    if (this.state.open) {
      if (this.props.onBeforeClose()) {
        this.setState({ open: false, opening: false, closing: true }, () =>
          setTimeout(() => {
            this.setState({ closing: false, open: false });
            this.props.onAfterClose();
          }, styles.transitionDuration)
        );
      }
    }
    window.document.body.style.overflow = this.bodyOverflowValue;
  };

  open = () => {
    if (!this.state.open) {
      if (this.props.onBeforeOpen()) {
        this.setState({ opening: true }, () =>
          setTimeout(() => {
            this.setState(
              { open: true, opening: false },
              this.props.onAfterOpen
            );
          }, styles.transitionDuration)
        );
      }
    }
    this.bodyOverflowValue = window.document.body.style.overflow;
    window.document.body.style.overflow = 'hidden';
  };

  onBackdropClick = () => {
    this.close();
  };

  onSwipe = (e) => {
    this.props.swipes ? e.dx >= 60 && this.close() : undefined;
  };

  render() {
    const showContent = [
      this.state.opening,
      this.state.open,
      this.state.closing,
    ].some((x) => x);
    const Resizer = this.props.swipes ? Resizable.Resizer : React.Fragment;
    return (
      <>
        {this.props.backdrop && (
          <Backdrop
            onClick={this.onBackdropClick}
            open={this.state.open}
            animated={this.props.animated}
            className={this.props.backdropClassName}
          />
        )}
        <Resizable
          mode={
            {
              top: 'vertical',
              bottom: 'vertical',
              left: 'horizontal',
              right: 'horizontal',
            }[this.props.side]
          }
          maxWidth={0}
          maxHeight={0}
          onResize={this.onSwipe}
        >
          <DrawerContext.Provider
            value={{
              side: this.props.side,
              close: this.close,
              onBackdropClick: this.onBackdropClick,
              open: this.state.open,
              animated: this.props.animated,
            }}
          >
            <Resizer>
              <Wrapper
                style={this.props.style}
                className={this.props.className}
                side={this.props.side}
                size={this.props.size}
                open={this.state.open}
                opening={this.state.opening}
                closing={this.state.closing}
                animated={this.props.animated}
              >
                {this.props.lineDrag && this.props.side == 'bottom' && (
                  <LineDrag />
                )}

                {this.props.closeButton && <CloseButton />}

                {this.props.Header && showContent && this.props.Header}

                {showContent && this.props.children}
              </Wrapper>
            </Resizer>
          </DrawerContext.Provider>
        </Resizable>
      </>
    );
  }
}

export default Object.assign(Drawer, { Header, Body, Backdrop });

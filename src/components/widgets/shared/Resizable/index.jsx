import styles from './resizable.module.scss';
import React, { Component, createRef } from 'react';
import ResizableContext from './ResizableContext';
import Resizer from './Resizer/Resizer';
import SyntheticEvent from './events/synthetic-event';

class Resizable extends Component {
  static defaultProps = {
    className: '',
    onResize: () => {},
    mode: 'both',
    minHeight: null,
    maxHeight: null,
    minWidth: null,
    maxWidth: null,
    resizingClass: '',
    onResizeStop: () => {},
    onResizeStart: () => {},
  };

  constructor(props) {
    super(props);
    this.el = createRef();
    this.mousePosition = createRef({ x: 0, y: 0 });
    this.elementSizing = createRef({ w: 0, h: 0 });
    this.currentHandler = createRef();
    this.resizingClassList = ['resizing', this.props.resizingClass].filter(
      (x) => x.trim()
    );
  }

  getElSize() {
    const computedStyles = window.getComputedStyle(this.el.current);
    return {
      w: parseInt(computedStyles.width, 10),
      h: parseInt(computedStyles.height, 10),
    };
  }

  mouseDownHandler = (e) => {
    const xLocation = e.type == 'touchstart' ? e.touches[0].clientX : e.clientX;
    const yLocation = e.type == 'touchstart' ? e.touches[0].clientY : e.clientY;
    this.mousePosition.current = {
      x: xLocation,
      y: yLocation,
    };
    this.currentHandler.current = e.target;
    this.props.onResizeStart(new SyntheticEvent(this.currentHandler.current));
    this.elementSizing.current = this.getElSize(this.el.current);

    document.addEventListener('mousemove', this.mouseMoveHandler);
    document.addEventListener('mouseup', this.mouseUpHandler);

    document.addEventListener('touchmove', this.mouseMoveHandler, {
      passive: false,
      capture: true,
    });
    document.addEventListener('touchend', this.mouseUpHandler);
  };

  needSkipEvent = (updatedSize) => {
    const isSameWidth = () => this.prevWidth === updatedSize.w;
    const isSameHeight = () => this.preHeight === updatedSize.h;
    switch (this.props.mode) {
      case 'horizontal':
        return isSameWidth();
      case 'vertical':
        return isSameHeight();
      default:
        return isSameWidth() && isSameWidth();
    }
  };

  styleHandlers = (event, elSize) => {
    const isSameWidth = () => this.prevWidth === elSize.w;
    const isSameHeight = () => this.preHeight === elSize.h;
    switch (this.props.mode) {
      case 'horizontal':
        if (isSameWidth()) {
          event.handler.classList.add('error-w');
        } else {
          event.handler.classList.remove('error-w');
        }
        break;
      case 'vertical':
        if (isSameHeight()) {
          event.handler.classList.add('error-h');
        } else {
          event.handler.classList.remove('error-h');
        }
        break;
      default:
        console.error('implement me');
        break;
    }
  };

  mouseMoveHandler = (e) => {
    this.el.current.classList.add(...this.resizingClassList);
    window.getSelection().empty();
    const needRevert = ['resizer-l', 'resizer-t'].includes(
      this.currentHandler.current.getAttribute('data-resizer-type')
    );
    const xLocation = e.type == 'touchmove' ? e.touches[0].clientX : e.clientX;
    const yLocation = e.type == 'touchmove' ? e.touches[0].clientY : e.clientY;
    const dx =
      (needRevert ? -1 : 1) * (xLocation - this.mousePosition.current.x);
    const dy =
      (needRevert ? -1 : 1) * (yLocation - this.mousePosition.current.y);

    const updatedSize = {
      w: this.elementSizing.current.w + dx,
      h: this.elementSizing.current.h + dy,
    };

    if (this.needSkipEvent(updatedSize)) {
      return;
    }

    switch (this.props.mode) {
      case 'horizontal':
        this.el.current.style.width = `${updatedSize.w}px`;
        break;
      case 'vertical':
        this.el.current.style.height = `${updatedSize.h}px`;
        break;
      default:
        this.el.current.style.width = `${updatedSize.w}px`;
        this.el.current.style.height = `${updatedSize.h}px`;
        break;
    }

    const elSize = this.getElSize(this.el.current);
    const event = new SyntheticEvent(this.currentHandler.current, dx, dy);

    this.styleHandlers(event, elSize);

    this.prevWidth = elSize.w;
    this.preHeight = elSize.h;

    this.props.onResize(event, elSize);
  };

  mouseUpHandler = () => {
    this.el.current.classList.remove(...this.resizingClassList);
    this.props.onResizeStop(new SyntheticEvent(this.currentHandler.current));

    document.removeEventListener('mousemove', this.mouseMoveHandler);
    document.removeEventListener('mouseup', this.mouseUpHandler);

    document.removeEventListener('touchmove', this.mouseMoveHandler);
    document.removeEventListener('touchend', this.mouseUpHandler);
  };

  render() {
    const style = {
      minWidth: this.props.minWidth,
      maxWidth: this.props.maxWidth,
      minHeight: this.props.minHeight,
      maxHeight: this.props.maxHeight,
    };
    return (
      <div
        style={style}
        ref={this.el}
        className={[styles.resizable, this.props.className].join(' ')}
      >
        <ResizableContext.Provider
          value={{
            mouseDownHandler: this.mouseDownHandler,
          }}
        >
          {this.props.children}
        </ResizableContext.Provider>
      </div>
    );
  }
}

export default Object.assign(Resizable, { Resizer });

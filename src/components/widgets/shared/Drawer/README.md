# API

## Drawer

### Props

| Name          | Type                                           | Default      | Description |
| ------------- | ---------------------------------------------- | ------------ | ----------- |
| style         | dict                                           | `{}`         |             |
| className     | string                                         | `''`         |             |
| open          | boolean                                        | `false`      |             |
| side          | `'top'` \| `'bottom'` \| `'right'` \| `'left'` | `'bottom'`   |             |
| animated      | boolean                                        | `true`       |             |
| backdrop      | boolean                                        | `false`      |             |
| closeButton   | boolean                                        | `false`      |             |
| size          | Any valid css metric value.                    | `50%`        |             |
| Header        | React.Node                                     | `null`       |             |
| lineDrag      | boolean                                        | `false`      |             |
| swipes        | boolean                                        | `false`      |             |
| onBeforeOpen  | function                                       | `() => true` |             |
| onAfterOpen   | function                                       | `() => {}`   |             |
| onBeforeClose | function                                       | `() => true` |             |
| onAfterClose  | function                                       | `() => {}`   |             |

## Header

### Props

| Name      | Type   | Default | Description |
| --------- | ------ | ------- | ----------- |
| style     | dict   | `{}`    |             |
| className | string | `''`    |             |

## Body

### Props

| Name      | Type   | Default | Description |
| --------- | ------ | ------- | ----------- |
| style     | dict   | `{}`    |             |
| className | string | `''`    |             |

### Basic example

```JSX
import React, { Component } from "react";
import Drawer from "./Drawer";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = { open: false };
  }

  onAfterClose = () => {
    this.setState({ open: false });
  };

  render() {
    return (
      <main>
        <Drawer
          className="my-class"
          open={this.state.open}
          side="left"
          backdrop
          size="300px"
          onAfterClose={this.onAfterClose}
        >
          <Drawer.Header>Hello Drawer!</Drawer.Header>
          <Drawer.Body>Hello Drawer.Body!</Drawer.Body>
        </Drawer>
      </main>
    );
  }
}
```

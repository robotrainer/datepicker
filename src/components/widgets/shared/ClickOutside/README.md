## API

### Props

| Name              | Type     | Default  | Description                    |
| ----------------- | -------- | -------- | ------------------------------ |
| onOutOutSideClick | function | () => {} | Callback for on click outside. |

### Context

| Name              | Type     | Default  | Description                    |
| ----------------- | -------- | -------- | ------------------------------ |
| onOutOutSideClick | function | () => {} | Callback for on click outside. |

### Basic example

```JSX
import React, { Component } from "react";
import ClickOutside, { ClickOutsideContext } from "@packages"

class App extends Component {
  render() {
    return (
      <main>
        <ClickOutside onOutOutSideClick={() => alert(1)}>
          <div>
            Some child content
            <ClickOutsideContext.Consumer>
              {({ onOutOutSideClick }) => {
                onOutOutSideClick(() => alert(2));
                return <div>Some deep child content</div>;
              }}
            </ClickOutsideContext.Consumer>
          </div>
        </ClickOutside>
      </main>
    );
  }
}
```

import React from 'react';
import ReactDOM from 'react-dom';

import App from '@components/app';

if (module.hot) {
  module.hot.accept();
}

document.addEventListener('DOMContentLoaded', async () => {
  ReactDOM.render(
    <React.StrictMode>
      <App/>
    </React.StrictMode>,
    process.env.rootContainer
  );
});

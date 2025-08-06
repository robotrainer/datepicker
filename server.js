const myArgs = process.argv.slice(2);

const express = require('express');
const fp = require('find-free-port');

const webpackDevMiddleware = require('webpack-dev-middleware');
const webpackHotMiddleware = require('webpack-hot-middleware');
const webpack = require('webpack');
const webpackConfig = require(myArgs[0]);

const path = require('path');

const app = express();

const compiler = webpack(webpackConfig);

const webpackHRMParams = {
  publicPath: '/dev',
  reload: true,
};

app
  .use(webpackDevMiddleware(compiler, webpackHRMParams))
  .use(webpackHotMiddleware(compiler, webpackHRMParams))
  .use(express.static(path.join(__dirname, webpackHRMParams.publicPath)));

app.get('*', (req, res) => {
  res.sendFile(path.resolve(__dirname, 'index.html'));
});

fp(3000, 3100, (err, freePort) => {
  const server = app.listen(freePort, () => {
    const host = server.address().address;
    const port = server.address().port;

    console.log('Listening at http://%s:%s', host, port);
  });
});

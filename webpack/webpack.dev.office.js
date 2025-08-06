const { merge } = require('webpack-merge');
const webpack = require('webpack');
const dev = require('./webpack.dev.js');

module.exports = merge(dev, {
  plugins: [
    new webpack.DefinePlugin({
      'process.env': { apiOrigin: '"https://10.0.1.90:650"' },
    }),
  ],
});

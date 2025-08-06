const { merge } = require('webpack-merge');
const webpack = require('webpack');
const path = require('path');
const base = require('./webpack.base.js');

module.exports = merge(base, {
  plugins: [
    new webpack.DefinePlugin({
      'process.env': {
        rootContainer: `document.getElementById("MyDiv")`,
      },
    }),
  ],
  output: {
    path: path.join(__dirname, '..', 'dist'),
    filename: '[name].js',
    publicPath: '/dev/',
  },
});

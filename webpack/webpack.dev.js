const { merge } = require('webpack-merge');
const webpack = require('webpack');
const vendorModules = require('../vendor/vendorModules');
const common = require('./webpack.common.js');

const path = require('path');
const sourcePath = path.join(__dirname, '../src');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'source-map',
  entry: {
    app: ['webpack-hot-middleware/client', path.join(sourcePath, 'index.jsx')],
    vendor: vendorModules,
  },
  optimization: {
    namedModules: true,
    noEmitOnErrors: true,
    splitChunks: { name: 'vendor' },
  },
  plugins: [
    new webpack.HotModuleReplacementPlugin(),
    new webpack.DefinePlugin({ 'process.env': { production: false } }),
  ],
});

const { merge } = require('webpack-merge');
const webpack = require('webpack');
const TerserPlugin = require('terser-webpack-plugin');
const common = require('./webpack.common.js');
const path = require('path');
const vendorManifest = require('../vendor/vendorManifest.json');

module.exports = merge(common, {
  mode: 'production',
  entry: { index: [path.join(__dirname, '..', 'src', 'index.jsx')] },
  optimization: {
    splitChunks: false,
    minimizer: [
      new TerserPlugin({
        parallel: true,
        terserOptions: {
          ecma: 6,
          compress: {
            pure_funcs: ['console.log'],
            ecma: 6,
            passes: 2,
            unsafe_math: true,
          },
        },
        extractComments: {
          filename: 'LICENSE.txt',
          condition: true,
          banner: false,
        },
      }),
    ],
    noEmitOnErrors: true,
  },
  plugins: [
    new webpack.DllReferencePlugin({
      context: __dirname,
      manifest: vendorManifest,
    }),
    new webpack.DefinePlugin({
      'process.env': { production: true },
    }),
  ],
});

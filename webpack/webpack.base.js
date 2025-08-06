const webpack = require('webpack');
const path = require('path');

const sourcePath = path.join(__dirname, '../src');

module.exports = {
  module: {
    rules: [
      {
        test: /\.(js|jsx)$/,
        exclude: /node_modules/,
        resolve: {
          extensions: ['.js', '.jsx'],
        },
        use: {
          loader: 'babel-loader',
        },
      },
      {
        test: /\.(css|sass|scss)$/,
        exclude: /\.module\.(css|sass|scss)$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              url: false,
            },
          },
          {
            loader: 'sass-loader',
            options: {
              implementation: require('sass'),
            },
          },
        ],
      },
      {
        test: /\.module\.(css|sass|scss)$/,
        use: [
          'style-loader',
          {
            loader: 'css-loader',
            options: {
              modules: true,
              importLoaders: 1,
              localIdentName: '[local]__[hash:base64:5]',
            },
          },
          'sass-loader',
        ],
      },
      {
        test: /\.(png|jpe?g|gif)$/,
        loader: 'url-loader',
      },
      {
        test: /\.(ttf|woff|woff2|eot)$/,
        loader: 'file-loader',
        options: {
          esModule: false,
          outputPath: '../fonts',
          publicPath: './fonts/',
        },
      },
    ],
  },
  resolve: {
    extensions: ['.js', '.jsx'],
    modules: [path.resolve(__dirname, '../node_modules'), sourcePath],
    alias: {
      '@assets': path.resolve(__dirname, `${sourcePath}/assets`),
      '@packages': path.resolve(__dirname, `${sourcePath}/packages`),
      '@components': path.resolve(__dirname, `${sourcePath}/components`),
      '@widgets': path.resolve(__dirname, `${sourcePath}/components/widgets`),
      '@api': path.resolve(__dirname, `${sourcePath}/API`),
      '@constants': path.resolve(__dirname, `${sourcePath}/constants`),
      '@utils': path.resolve(__dirname, `${sourcePath}/utils`),
      '@errors': path.resolve(__dirname, `${sourcePath}/errors`),
      '@pages': path.resolve(__dirname, `${sourcePath}/pages`),
      '@layouts': path.resolve(__dirname, `${sourcePath}/layouts`),
      '@providers': path.resolve(__dirname, `${sourcePath}/providers`),
      '@stores': path.resolve(__dirname, `${sourcePath}/stores`),
      '@': path.resolve(__dirname, `${sourcePath}`),
    },
  },
  plugins: [
    new webpack.ProvidePlugin({ React: 'react' }),
    new webpack.DefinePlugin({
      'process.env': {
        npm_package_name: JSON.stringify(process.env.npm_package_name),
        npm_package_version: JSON.stringify(process.env.npm_package_version),
      },
    }),
  ],
};

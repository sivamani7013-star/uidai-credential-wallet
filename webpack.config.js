
const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'development',

  entry: './src/index.tsx',

  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    clean: true,
    publicPath: '/',
  },

  resolve: {
    extensions: ['.tsx', '.ts', '.js'],
  },

  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: {
          loader: 'babel-loader',
          options: {
            babelrc: false,
            configFile: false,
            presets: [
              '@babel/preset-env',
              ['@babel/preset-react', { runtime: 'automatic' }],
              '@babel/preset-typescript',
            ],
          },
        },
      },
      {
        test: /\.css$/,
        use: [
          'style-loader',
          'css-loader',
          'postcss-loader',
        ],
      },
    ],
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: './public/index.html',
    }),

    new CopyWebpackPlugin({
      patterns: [
        { from: 'public/service-worker.js', to: 'service-worker.js' },
        { from: 'public/manifest.webmanifest', to: 'manifest.webmanifest' },
        { from: 'public/api/credentials', to: 'api/credentials' },
      ],
    }),
  ],

  devServer: {
    port: 3000,
    historyApiFallback: true,
    open: true,

    setupMiddlewares: (middlewares, devServer) => {
      devServer.app.get('/api/credentials', (_req, res) => {

       
        setTimeout(() => {

          res.setHeader('Content-Type', 'application/json');

          res.json([
            {
              id: 'aadhaar-001',
              title: 'Aadhaar Card',
              issuer: 'Unique Identification Authority of India',
              type: 'Identity',
              number: '4829-1637-2056',
              holder: 'siva kumar',
              issuedOn: '12 Mar 2022',
              status: 'Verified',
              icon: 'ID',
            },
            {
              id: 'ekyc-002',
              title: 'eKYC Profile',
              issuer: 'UIDAI Sandbox',
              type: 'Identity',
              number: 'EKYC-9081-4420',
              holder: 'siva kumar',
              issuedOn: '08 Jan 2024',
              status: 'Verified',
              icon: 'EK',
            },
            {
              id: 'address-003',
              title: 'Address Certificate',
              issuer: 'Digital Identity Services',
              type: 'Address',
              number: 'ADDR-2024-7812',
              holder: 'siva kumar',
              issuedOn: '21 Jun 2024',
              status: 'Active',
              icon: 'AD',
            },
          ]);

        }, 4000);

      });

      return middlewares;
    },
  },
};

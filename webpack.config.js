const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const { ModuleFederationPlugin } = require("webpack").container;

module.exports = {
  mode: process.env.NODE_ENV === "production" ? "production" : "development",
  entry: "./src/index.tsx",
  devServer: {
    port: 3003,
    historyApiFallback: true,
    hot: false, // ✅ no HMR
    headers: {
      "Access-Control-Allow-Origin": "*", // just in case
    },
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    publicPath: "http://localhost:3003/",
    clean: true,
  },
  resolve: {
    extensions: [".ts", ".tsx", ".js", ".jsx", ".json"],
  },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
    ],
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./public/index.html",
    }),
    new ModuleFederationPlugin({
      name: "design_system",
      filename: "remoteEntry.js",
      exposes: {
        "./Layout": "./src/components/Layout.tsx",
        "./Theme": "./src/theme/theme.ts",
        "./Tokens": "./src/theme/theme.json",
        "./ThemeFromTokens": "./src/theme/themeFromTokens.ts",
        "./Button": "./src/components/Button.tsx",
        "./Input": "./src/components/Input.tsx",
        "./Card": "./src/components/Card.tsx",
        "./types": "./src/types.ts",
      },
      shared: {
        react: {
          singleton: true,
          eager: true,
          requiredVersion: "^19.1.1",
        },
        "react-dom": {
          singleton: true,
          eager: true,
          requiredVersion: "^19.1.1",
        },
        "@mantine/core": {
          singleton: true,
          eager: true,
          requiredVersion: "^8.3.2",
        },
        "@mantine/hooks": {
          singleton: true,
          eager: true, //we can remove eager if we want to lazy load
          requiredVersion: "^8.3.2",
        },
        "lucide-react": {
          singleton: true,
          eager: true,
          requiredVersion: "^0.544.0",
        },
      },
    }),
  ],
};

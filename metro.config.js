const { getDefaultConfig } = require("expo/metro-config");
const { withUniwindConfig } = require("uniwind/metro");

const config = withUniwindConfig(getDefaultConfig(__dirname), {
	cssEntryFile: "./global.css",
	defaultColorScheme: "dark",
});

module.exports = config;
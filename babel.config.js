module.exports = function (api) {
    api.cache(true);
    // babel-preset-expo injects react-native-worklets/plugin automatically
    // when react-native-worklets is installed (required by Reanimated 4).
    return { presets: ['babel-preset-expo'] };
};

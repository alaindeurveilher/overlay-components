const { withNativeFederation, share, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    ...share({
      '@primeuix/themes': {
        singleton: true,
        strictVersion: true,
        requiredVersion: 'auto',
        includeSecondaries: true,
        build: 'separate',
      },
      // '@angular/platform-browser/animations': {
      //   singleton: true,
      //   strictVersion: true,
      //   requiredVersion: 'auto',
      // },
      // '@angular/animations': {
      //   singleton: true,
      //   strictVersion: true,
      //   requiredVersion: 'auto',
      // },
    }),
  },

  externals: [
    "chart.js/auto"
  ],

  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
    // Add further packages you don't need at runtime
  ],

  // Please read our FAQ about sharing libs:
  // https://shorturl.at/jmzH0

  features: {
    // New feature for more performance and avoiding
    // issues with node libs. Comment this out to
    // get the traditional behavior:
    ignoreUnusedDeps: false
  }
  
});

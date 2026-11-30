import path from 'node:path';

export const config: WebdriverIO.Config = {
  // --- What to run ---
  runner: 'local',
  specs: ['./test/specs/**/*.ts'],
  maxInstances: 1, // one emulator, so one test session at a time

  // --- Which device and which app (sent to Appium when a session starts) ---
  capabilities: [
    {
      platformName: 'Android',
      'appium:automationName': 'UiAutomator2',
      'appium:avd': 'Arete_API_35', // Appium boots this emulator if it isn't running
      'appium:app': path.join(import.meta.dirname, 'apps', 'arete.apk'),
      'appium:appPackage': 'com.stefanslavov.arete',
      'appium:appActivity': 'com.stefanslavov.arete.MainActivity',
      'appium:autoGrantPermissions': true, // accept the notification permission dialog
      'appium:newCommandTimeout': 240, // seconds without a command before Appium ends the session
    },
  ],

  // --- Timeouts and logging ---
  logLevel: 'warn', // switch to 'info' when debugging
  waitforTimeout: 10_000, // how long waits and assertions retry before failing
  connectionRetryTimeout: 120_000,
  connectionRetryCount: 2,

  // --- Appium server, started and stopped automatically ---
  services: [['appium', { logPath: './logs' }]],

  // --- Test framework and reporting ---
  framework: 'mocha',
  reporters: ['spec'],
  mochaOpts: {
    ui: 'bdd',
    timeout: 120_000, // the first run installs the APK, so allow up to 2 minutes per test
  },
  before: async () => {
    // React Native exposes testID as a resource-id without the package prefix,
    // so don't let UiAutomator2 prepend "com.stefanslavov.arete:id/" to id selectors
    await driver.updateSettings({ disableIdLocatorAutocompletion: true });
  },
};
// iOS configuration
const iosConfig = {
  platformName: 'iOS',
  'appium:deviceName': 'iPhone 14',
  'appium:platformVersion': '16.0',
  'appium:automationName': 'XCUITest',
  'appium:app': '', // Path to your .app or .ipa file
  'appium:bundleId': '', // Your app bundle ID (e.g., com.example.app)
  'appium:udid': '', // Device UDID (for real device)
  'appium:newCommandTimeout': 60,
  'appium:commandTimeouts': { 'implicit': 5000 }
};

module.exports = iosConfig;
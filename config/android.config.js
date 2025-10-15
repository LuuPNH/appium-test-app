// Android configuration
const androidConfig = {
  platformName: 'Android',
  'appium:deviceName': 'Android Emulator',
  'appium:platformVersion': '16', // Updated to match your device's Android version
  'appium:automationName': 'UiAutomator2',
  'appium:app': './app-file/app-qa-release.apk', // Path to your APK file
  'appium:appPackage': 'com.bosch.associateassistance', // Your app package name
  'appium:appActivity': 'com.bosch.associateassistance.UI.Activities.SplashScreenActivity', // Correct main activity
  'appium:newCommandTimeout': 60,
  'appium:commandTimeouts': { 'implicit': 5000 }
};

module.exports = androidConfig;
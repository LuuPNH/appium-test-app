// Base configuration for common settings
const baseConfig = {
  hostname: 'localhost',
  port: 4723,
  path: '/',
  logLevel: 'info',
  capabilities: {
    'appium:newCommandTimeout': 60,
    'appium:connectHardwareKeyboard': true
  }
};

module.exports = baseConfig;
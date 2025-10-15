# Appium Mobile Test Automation Framework

A comprehensive Appium-based test automation framework for testing iOS and Android mobile applications.

## 🚀 Features

- ✅ Cross-platform support (Android & iOS)
- ✅ Page Object Model (POM) design pattern
- ✅ Smoke tests for app connectivity verification
- ✅ Configurable test environments
- ✅ Screenshot capture utilities
- ✅ Comprehensive test utilities and helpers
- ✅ Mocha test framework with Chai assertions

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

### Required Software
- **Node.js** (v16.0.0 or higher)
- **npm** or **yarn** package manager
- **Appium Server** (will be installed via npm)

### For Android Testing
- **Android Studio** with SDK Tools
- **Java Development Kit (JDK)** 8 or 11
- **Android SDK** and **Platform Tools**
- **Android Emulator** or physical Android device
- **ANDROID_HOME** environment variable set

### For iOS Testing (macOS only)
- **Xcode** (latest version recommended)
- **Xcode Command Line Tools**
- **iOS Simulator** or physical iOS device
- **WebDriverAgent** (automatically handled by Appium)

## 🛠️ Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd appium-test-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Verify your environment setup:**
   ```bash
   npm run appium-doctor
   ```
   This will check if your system is properly configured for Appium testing.

## ⚙️ Configuration

### 1. Update App Configuration

Edit the configuration files in the `config/` directory:

#### For Android (`config/android.config.js`):
```javascript
'appium:app': '/path/to/your/app.apk',
'appium:appPackage': 'com.yourapp.package',
'appium:appActivity': 'com.yourapp.MainActivity'
```

#### For iOS (`config/ios.config.js`):
```javascript
'appium:app': '/path/to/your/app.app',
'appium:bundleId': 'com.yourapp.bundleid'
```

### 2. Environment Variables

You can set the test platform using environment variables:
```bash
export TEST_PLATFORM=android  # or ios
```

## 🏃‍♂️ Running Tests

### Start Appium Server
First, start the Appium server:
```bash
npx appium
```

### Run All Tests
```bash
npm test
```

### Run Platform-Specific Tests
```bash
# Android tests
npm run test:android

# iOS tests
npm run test:ios
```

### Run Smoke Tests Only
```bash
npm run test:smoke
```

## 📱 Smoke Test - Connectivity Verification

The smoke test (`tests/smoke/connectivity.test.js`) verifies:

1. **App Connection**: Confirms the test can connect to your mobile app
2. **Device Capabilities**: Retrieves and validates device information
3. **Basic Gestures**: Tests fundamental touch interactions

### What the Smoke Test Does:
- ✅ Establishes connection with the mobile app
- ✅ Retrieves current activity/context
- ✅ Gets device orientation and capabilities
- ✅ Verifies app responsiveness via page source
- ✅ Tests basic touch gestures (tap at screen center)

## 📁 Project Structure

```
appium-test-app/
├── config/                 # Configuration files
│   ├── android.config.js   # Android-specific settings
│   ├── ios.config.js       # iOS-specific settings
│   └── base.config.js      # Common configuration
├── drivers/                # Driver management
│   └── DriverManager.js    # WebDriver initialization
├── pages/                  # Page Object Models
│   └── BasePage.js         # Base page class
├── tests/                  # Test files
│   └── smoke/              # Smoke tests
│       └── connectivity.test.js
├── utils/                  # Helper utilities
│   └── TestUtils.js        # Test utility functions
├── screenshots/            # Test screenshots
├── package.json            # Dependencies and scripts
└── README.md              # This file
```

## 🔧 Writing Tests

### Example Test Structure:
```javascript
const { expect } = require('chai');
const DriverManager = require('../drivers/DriverManager');

describe('Your Test Suite', function() {
  let driverManager;
  let driver;

  before(async function() {
    driverManager = new DriverManager();
    driver = await driverManager.createDriver();
  });

  after(async function() {
    await driverManager.quitDriver();
  });

  it('should perform some test action', async function() {
    // Your test logic here
  });
});
```

### Using Page Objects:
```javascript
const BasePage = require('../pages/BasePage');

class LoginPage extends BasePage {
  constructor(driver) {
    super(driver);
  }

  async login(username, password) {
    await this.typeText('#username', username);
    await this.typeText('#password', password);
    await this.click('#loginButton');
  }
}
```

## 🔍 Troubleshooting

### Common Issues:

1. **Appium Server Not Running**
   ```bash
   # Start Appium server
   npx appium
   ```

2. **Environment Issues**
   ```bash
   # Check environment setup
   npm run appium-doctor
   ```

3. **App Configuration Missing**
   - Ensure app path, package name, and activity are correctly set in config files

4. **Device/Emulator Not Connected**
   ```bash
   # Check connected Android devices
   adb devices
   
   # Check iOS simulators
   xcrun simctl list devices
   ```

5. **Permission Issues (iOS)**
   - Ensure proper development team and provisioning profiles are set

## 📸 Screenshots

Screenshots are automatically saved to the `screenshots/` directory when using the `TestUtils.takeScreenshot()` method.

## 🤝 Contributing

1. Follow the existing code structure and patterns
2. Add tests for new functionality
3. Update documentation as needed
4. Use meaningful commit messages

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For issues and questions:
1. Check the troubleshooting section above
2. Review Appium documentation: https://appium.io/docs/
3. Check device/emulator setup guides

---

**Happy Testing! 🎉**
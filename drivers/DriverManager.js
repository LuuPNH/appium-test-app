const { remote } = require('webdriverio');
const baseConfig = require('../config/base.config');
const androidConfig = require('../config/android.config');
const iosConfig = require('../config/ios.config');

class DriverManager {
  constructor() {
    this.driver = null;
    this.platform = process.env.TEST_PLATFORM || 'android';
  }

  async createDriver() {
    const platformConfig = this.platform === 'ios' ? iosConfig : androidConfig;
    
    const options = {
      ...baseConfig,
      capabilities: {
        ...baseConfig.capabilities,
        ...platformConfig
      }
    };

    try {
      this.driver = await remote(options);
      console.log(`✅ Successfully connected to ${this.platform.toUpperCase()} driver`);
      return this.driver;
    } catch (error) {
      console.error(`❌ Failed to create ${this.platform.toUpperCase()} driver:`, error.message);
      throw error;
    }
  }

  async quitDriver() {
    if (this.driver) {
      try {
        await this.driver.deleteSession();
        console.log(`✅ Successfully closed ${this.platform.toUpperCase()} driver`);
      } catch (error) {
        console.error(`❌ Error closing driver:`, error.message);
      }
      this.driver = null;
    }
  }

  getDriver() {
    if (!this.driver) {
      throw new Error('Driver not initialized. Call createDriver() first.');
    }
    return this.driver;
  }
}

module.exports = DriverManager;
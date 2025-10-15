// Test utilities and helper functions
class TestUtils {
  
  /**
   * Wait for an element to be present
   * @param {WebDriver} driver - WebDriver instance
   * @param {string} selector - Element selector
   * @param {number} timeout - Timeout in milliseconds
   */
  static async waitForElement(driver, selector, timeout = 10000) {
    try {
      const element = await driver.$(selector);
      await element.waitForExist({ timeout });
      return element;
    } catch (error) {
      throw new Error(`Element '${selector}' not found within ${timeout}ms`);
    }
  }

  /**
   * Take a screenshot
   * @param {WebDriver} driver - WebDriver instance
   * @param {string} filename - Screenshot filename
   */
  static async takeScreenshot(driver, filename) {
    try {
      const screenshot = await driver.saveScreenshot(`./screenshots/${filename}.png`);
      console.log(`📸 Screenshot saved: ${filename}.png`);
      return screenshot;
    } catch (error) {
      console.error(`❌ Failed to take screenshot: ${error.message}`);
    }
  }

  /**
   * Wait for a specific time
   * @param {number} ms - Milliseconds to wait
   */
  static async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Retry a function with exponential backoff
   * @param {Function} fn - Function to retry
   * @param {number} maxRetries - Maximum number of retries
   * @param {number} initialDelay - Initial delay in milliseconds
   */
  static async retry(fn, maxRetries = 3, initialDelay = 1000) {
    let lastError;
    
    for (let i = 0; i <= maxRetries; i++) {
      try {
        return await fn();
      } catch (error) {
        lastError = error;
        if (i === maxRetries) break;
        
        const delay = initialDelay * Math.pow(2, i);
        console.log(`🔄 Retry ${i + 1}/${maxRetries} after ${delay}ms...`);
        await this.sleep(delay);
      }
    }
    
    throw lastError;
  }

  /**
   * Get platform-specific selector
   * @param {string} platform - Platform name (android/ios)
   * @param {object} selectors - Object with android and ios selectors
   */
  static getPlatformSelector(platform, selectors) {
    if (platform.toLowerCase() === 'ios') {
      return selectors.ios;
    }
    return selectors.android;
  }
}

module.exports = TestUtils;
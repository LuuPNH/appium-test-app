// Base Page Object Model class
class BasePage {
  constructor(driver) {
    this.driver = driver;
    this.platform = process.env.TEST_PLATFORM || 'android';
  }

  /**
   * Find element by selector
   * @param {string} selector - Element selector
   */
  async findElement(selector) {
    return await this.driver.$(selector);
  }

  /**
   * Find multiple elements by selector
   * @param {string} selector - Element selector
   */
  async findElements(selector) {
    return await this.driver.$$(selector);
  }

  /**
   * Wait for element to be present
   * @param {string} selector - Element selector
   * @param {number} timeout - Timeout in milliseconds
   */
  async waitForElement(selector, timeout = 10000) {
    const element = await this.findElement(selector);
    await element.waitForExist({ timeout });
    return element;
  }

  /**
   * Click on element
   * @param {string} selector - Element selector
   */
  async click(selector) {
    const element = await this.waitForElement(selector);
    await element.click();
  }

  /**
   * Type text into element
   * @param {string} selector - Element selector
   * @param {string} text - Text to type
   */
  async typeText(selector, text) {
    const element = await this.waitForElement(selector);
    await element.clearValue();
    await element.setValue(text);
  }

  /**
   * Get text from element
   * @param {string} selector - Element selector
   */
  async getText(selector) {
    const element = await this.waitForElement(selector);
    return await element.getText();
  }

  /**
   * Check if element is displayed
   * @param {string} selector - Element selector
   */
  async isDisplayed(selector) {
    try {
      const element = await this.findElement(selector);
      return await element.isDisplayed();
    } catch (error) {
      return false;
    }
  }

  /**
   * Scroll to element
   * @param {string} selector - Element selector
   */
  async scrollToElement(selector) {
    const element = await this.waitForElement(selector);
    await element.scrollIntoView();
  }

  /**
   * Get platform-specific selector
   * @param {object} selectors - Object with android and ios selectors
   */
  getPlatformSelector(selectors) {
    if (this.platform.toLowerCase() === 'ios') {
      return selectors.ios;
    }
    return selectors.android;
  }
}

module.exports = BasePage;
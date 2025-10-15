const { expect } = require('chai');
const DriverManager = require('../../drivers/DriverManager');

describe('Smoke Test - App Connectivity', function() {
  let driverManager;
  let driver;

  before(async function() {
    this.timeout(60000); // 60 seconds timeout for driver initialization
    
    console.log('🚀 Starting smoke test for app connectivity...');
    driverManager = new DriverManager();
    
    try {
      driver = await driverManager.createDriver();
      console.log('✅ Driver created successfully');
    } catch (error) {
      console.error('❌ Failed to create driver in before hook:', error.message);
      throw error;
    }
  });

  after(async function() {
    this.timeout(30000); // 30 seconds timeout for cleanup
    
    if (driverManager) {
      await driverManager.quitDriver();
      console.log('🧹 Driver cleanup completed');
    }
  });

  it('should successfully connect to the mobile app', async function() {
    this.timeout(30000); // 30 seconds timeout for the test
    
    try {
      // Verify driver is available
      expect(driver).to.not.be.null;
      expect(driver).to.not.be.undefined;
      
      // Get current activity/context to verify connection
      const currentActivity = await driver.getCurrentActivity();
      console.log(`📱 Current activity: ${currentActivity}`);
      
      // Verify we can get basic device information
      const orientation = await driver.getOrientation();
      console.log(`📐 Device orientation: ${orientation}`);
      
      // Try to get page source to ensure app is responsive
      const pageSource = await driver.getPageSource();
      expect(pageSource).to.be.a('string');
      expect(pageSource.length).to.be.greaterThan(0);
      
      console.log('✅ App connectivity test passed - app is responsive');
      
    } catch (error) {
      console.error('❌ App connectivity test failed:', error.message);
      throw error;
    }
  });

  it('should be able to get device capabilities', async function() {
    this.timeout(15000);
    
    try {
      const capabilities = await driver.capabilities;
      
      expect(capabilities).to.not.be.null;
      expect(capabilities.platformName).to.be.a('string');
      
      console.log(`📋 Platform: ${capabilities.platformName}`);
      console.log(`📋 Platform Version: ${capabilities.platformVersion}`);
      console.log(`📋 Device Name: ${capabilities.deviceName}`);
      
      console.log('✅ Device capabilities retrieved successfully');
      
    } catch (error) {
      console.error('❌ Failed to get device capabilities:', error.message);
      throw error;
    }
  });

  it('should be able to perform basic gestures', async function() {
    this.timeout(20000);
    
    try {
      // Get window size for gesture calculations
      const windowSize = await driver.getWindowSize();
      expect(windowSize).to.have.property('width');
      expect(windowSize).to.have.property('height');
      
      console.log(`📐 Window size: ${windowSize.width}x${windowSize.height}`);
      
      // Test tap gesture at center of screen
      const centerX = Math.floor(windowSize.width / 2);
      const centerY = Math.floor(windowSize.height / 2);
      
      await driver.touchAction({
        action: 'tap',
        x: centerX,
        y: centerY
      });
      
      console.log(`👆 Performed tap gesture at (${centerX}, ${centerY})`);
      console.log('✅ Basic gesture test passed');
      
    } catch (error) {
      console.error('❌ Basic gesture test failed:', error.message);
      throw error;
    }
  });
});
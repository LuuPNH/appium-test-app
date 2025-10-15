<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Appium Mobile Test Automation Project

This workspace contains an Appium-based mobile test automation framework for testing iOS and Android applications.

## Project Guidelines for Copilot

### Testing Framework
- Use Appium WebDriver for mobile automation
- Write tests in JavaScript/Node.js with Mocha/Jest
- Support both Android and iOS platforms
- Use Page Object Model (POM) design pattern
- Include proper wait strategies and error handling

### Code Structure
- `/tests/` - Test files organized by feature
- `/config/` - Configuration files for different environments
- `/utils/` - Helper functions and utilities
- `/pages/` - Page object models
- `/drivers/` - Driver initialization and capabilities

### Best Practices
- Always include proper setup and teardown in tests
- Use explicit waits instead of implicit waits
- Implement proper error handling and reporting
- Follow naming conventions for test files (*.test.js)
- Include detailed assertions with meaningful messages

### Dependencies
- appium
- webdriverio or wd (WebDriver client)
- mocha or jest (test framework)
- chai (assertions)
- appium-doctor (environment validation)

### Configuration
- Separate capability files for Android and iOS
- Environment-specific configurations
- Support for local and remote execution
- Proper logging configuration
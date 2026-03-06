# MaterialLogin automation

E2E Test Automation project for `MaterialLoginExample.apk`. 
Built with **WebdriverIO**, **Appium**, and **Cucumber**. Follows the **Page Object Model (POM)** pattern.

## Requirements
- Node.js (v16+)
- Appium 2.0+ & UiAutomator2 driver
- Android Emulator or physical device (USB Debugging enabled)
- `MaterialLoginExample.apk` located in `../MaterialLoginExample.apk`

## Setup

```bash
npm install
npm i -g appium
appium driver install uiautomator2
```

## Execution

Ensure an Android device or emulator is running and accessible via ADB (`adb devices`).

```bash
npm run wdio
```

## Project Structure
- `features/*.feature`: Gherkin scenarios for Login and Registration.
- `features/pageobjects/*.js`: Page Object classes.
- `features/step-definitions/*.js`: Cucumber step definitions and assertions.

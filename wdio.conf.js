const path = require('path');
process.env.ANDROID_HOME = 'C:\\Users\\Gabo\\AppData\\Local\\Android\\Sdk';


exports.config = {
    // Runner Configuration
    runner: 'local',
    port: 4723, // default appium port

    // Specify Test Files
    specs: [
        './features/**/*.feature'
    ],
    exclude: [],

    // Capabilities
    maxInstances: 1,
    capabilities: [{
        platformName: 'Android',
        'appium:deviceName': 'Android Emulator',
        'appium:automationName': 'UiAutomator2',
        'appium:app': path.join(process.cwd(), '..', 'MaterialLoginExample.apk'),
        'appium:appWaitActivity': '*',
        'appium:autoGrantPermissions': true,
        'appium:noReset': true,
        'appium:fullReset': false,
    }],

    // Test Configurations
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 0,
    services: [
        ['appium', {
            command: 'appium',
        }]
    ],
    framework: 'cucumber',
    reporters: ['spec'],

    // Cucumber configuration
    cucumberOpts: {
        require: ['./features/step-definitions/steps.js'],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        format: ['pretty'],
        colors: true,
        snippets: true,
        source: true,
        profile: [],
        strict: false,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false
    },
};

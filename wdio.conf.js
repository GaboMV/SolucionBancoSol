const path = require('path');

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
        // Asegúrate que esta ruta relative coincida con el path donde está MaterialLoginExample.apk
        'appium:app': path.join(process.cwd(), '..', 'MaterialLoginExample.apk'),
        'appium:appWaitActivity': '*', 
        'appium:autoGrantPermissions': true,
        'appium:noReset': false,
        'appium:fullReset': true,
    }],

    // Test Configurations
    logLevel: 'info',
    bail: 0,
    waitforTimeout: 15000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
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

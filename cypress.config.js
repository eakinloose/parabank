const { defineConfig } = require("cypress");
require("dotenv").config();

module.exports = defineConfig({
  pageLoadTimeout: 60000,
  e2e: {
    downloadsFolder: "cypress/downloads",
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
    },
    baseUrl: "https://parabank.parasoft.com",
    viewportWidth: 1440,
    viewportHeight: 950,
    defaultCommandTimeout: 20000,
    screenshotOnRunFailure: true,
    trashAssetsBeforeRuns: true,
    video: false,
    reporter: "cypress-mochawesome-reporter",
    reporterOptions: {
      charts: true,
      reportPageTitle: "parabank test report",
      embeddedScreenshots: true,
      inlineAssets: true,
      saveAllAttempts: false,
    },
    retries: {
      runMode: 0,
      openMode: 0,
    },
    env: {
      API_KEY: process.env.API_KEY,
    },
  },
});

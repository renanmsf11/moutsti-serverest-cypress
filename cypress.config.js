const { defineConfig } = require("cypress");
const cucumber = require('cypress-cucumber-preprocessor').default;
module.exports = defineConfig({
  e2e: {
    defaultCommandTimeout: 10000,
    viewportHeight: 900,
    viewportWidth: 1400,
     specPattern: [
            "cypress/e2e/**/*.feature",
            "cypress/e2e/api/**/*.cy.js"
     ],
    setupNodeEvents(on, config) { on('file:preprocessor', cucumber()); },
  },
});
import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

When('the "Standard" user click "Logout" button at "Home" page', () => {
    cy.fixture('homePOM').then((el) => {
      cy.get(el.logoutButtonHomePage).click();
    })
})


import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

const urlLoginPage = 'https://front.serverest.dev/login'

Given('the user navigate to "Serverest" login page', () => {
    cy.visit(urlLoginPage)
})

Then('the user must be redirected to "Serverest" login page', () => {
    cy.fixture('loginPOM').then((el) => {
        cy.get(el.emailFieldLoginPage).should('be.visible');
        cy.get(el.passwordFieldLoginPage).should('be.visible');
        cy.get(el.submitFieldLoginPage).should('be.visible');
    })
})

When('the user click "Register" button at "Login" page', () => {
    cy.fixture('loginPOM').then((el) => {
        cy.get(el.registerButtonLoginPage).should('be.visible').click();

    })
})

Then('the user must be redirected to "Register" page', () => {
    cy.fixture('registerPOM').then((el) => {

        cy.get(el.nameFieldRegisterPage).should('be.visible');
        cy.get(el.emailFieldRegisterPage).should('be.visible');
        cy.get(el.passwordFieldRegisterPage).should('be.visible');

    })
})

Then('the user type valid "Standard" user "Email" at "Login" page', () => {

    cy.fixture('loginPOM').then((el) => {
        cy.readFile('cypress/fixtures/userStandard.json').then(user => {
            cy.get(el.emailFieldLoginPage).type(user.emailStandard);
        });
    })
})

Then('the user type valid "Standard" user "Password" at "Login" page', () => {

    cy.fixture('loginPOM').then((el) => {
        cy.readFile('cypress/fixtures/userStandard.json').then(user => {

            cy.get(el.passwordFieldLoginPage).type(user.password);
        });
    })
})

Then('the user type valid "Admin" user "Email" at "Login" page', () => {

    cy.fixture('loginPOM').then((el) => {
        cy.readFile('cypress/fixtures/userAdmin.json').then(user => {
            cy.get(el.emailFieldLoginPage).type(user.emailAdmin);
        });
    })
})

Then('the user type valid "Admin" user "Password" at "Login" page', () => {

    cy.fixture('loginPOM').then((el) => {
        cy.readFile('cypress/fixtures/userAdmin.json').then(user => {

            cy.get(el.passwordFieldLoginPage).type(user.password);
        });
    })
})


Then('the user click "Login" button at "Login" page', () => {

    cy.fixture('loginPOM').then((el) => {
        cy.get(el.submitFieldLoginPage).click();
    })
})






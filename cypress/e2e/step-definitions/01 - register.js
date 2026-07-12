import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";

const urlRegisterPage = 'https://front.serverest.dev/cadastrarusuarios'
const randomNumber = Cypress._.random(1, 100000);
const randomName = `newUser-${randomNumber}`;
const randomStandardEmail = `email-new-standard-${randomNumber}@user.com`;
const randomAdminEmail = `email-new-admin-${randomNumber}@user.com`;
const randomPassword = `pass${randomNumber}`;

Cypress.env('randomStandardEmail', randomStandardEmail);
Cypress.env('randomAdminEmail', randomAdminEmail);
Cypress.env('randomPassword', randomPassword);

Given('the user is at "Register" page', () => {
    cy.url().should('eq', urlRegisterPage);
})


When('the user fill "Name" field at "Register" page', () => {
    cy.fixture('registerPOM').then((el) => {
        cy.get(el.nameFieldRegisterPage).type(randomName);
    })
})

When('the user fill "Email" field for "Standard" user at "Register" page', () => {
    const randomStandardEmail = Cypress.env("randomStandardEmail");
    cy.fixture('registerPOM').then((el) => {
        cy.get(el.emailFieldRegisterPage).type(randomStandardEmail);
    })
})

When('the user fill "Email" field for "Admin" user at "Register" page', () => {
    const randomAdminEmail = Cypress.env("randomAdminEmail");
    cy.fixture('registerPOM').then((el) => {
        cy.get(el.emailFieldRegisterPage).type(randomAdminEmail);
    })
})

When('the user fill "Password" field at "Register" page', () => {
    cy.fixture('registerPOM').then((el) => {
        cy.get(el.passwordFieldRegisterPage).type(randomPassword);
    })
})

When('the user click "Register" button at "Register" page', () => {
    cy.fixture('registerPOM').then((el) => {
        cy.get(el.registerButtonRegisterPage).click();

    })
})

When('the user must be able to visualize feedback toast message "Registered with success"', () => {
    cy.fixture('registerPOM').then((el) => {
        cy.get(el.registeredWithSuccessToastMessage).should('be.visible');

       
    })
})


When('the user must be redirected to the "Home" page logged in as "Standard" user', () => {
    cy.fixture('homePOM').then((el) => {
        cy.wait(2000)
        cy.get(el.searchProductsButtonHomePage).should('be.visible');
         cy.writeFile('cypress/fixtures/userStandard.json', {
            emailStandard: randomStandardEmail,
            password: randomPassword
        });
    })
})

When('the user must be redirected to the "Home" page logged in as "Admin" user', () => {
    cy.fixture('homePOM').then((el) => {
        cy.get(el.listProductsButton).should('be.visible');
        cy.get(el.reportsButton).should('be.visible');
        cy.get(el.registerProductsButton).should('be.visible');
        cy.writeFile('cypress/fixtures/userAdmin.json', {
            emailAdmin: randomAdminEmail,
            password: randomPassword
        });
    })
})


When('the user click "Register as Admin" checkbox at "Register" page', () => {
    cy.fixture('registerPOM').then((el) => {
        cy.get(el.registerAsAdminRegisterPage).click();
    })
})

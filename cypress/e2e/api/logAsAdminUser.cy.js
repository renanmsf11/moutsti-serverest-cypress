describe('POST /login - Create and Log in with new "Admin" user', () => {

    it('should login as "Admin" user successfully', () => {

        const random = Cypress._.random(1, 100000);

        const user = {
            nome: 'teste',
            email: `teste${random}@qa.com`,
            password: 'teste',
            administrador: 'true'
        };

        cy.request('POST', 'https://serverest.dev/usuarios', user);

        cy.request('POST', 'https://serverest.dev/login', {
            email: user.email,
            password: user.password
        }).then((response) => {

            expect(response.status).to.eq(200);
            expect(response.body.authorization).to.exist;

            cy.log(`Logged in with: ${user.email}`);
            cy.log(`Password: ${user.password}`);
            cy.log(`User type: ${user.administrador === 'true' ? 'Admin' : 'Standard'}`);

            console.log('Logged in with:', user.email);
            console.log('User type:', user.administrador);
        });

    });

});
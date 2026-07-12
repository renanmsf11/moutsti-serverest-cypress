describe('POST /usuarios - Create new Admin User from API(201)', () => {

    it('Validate that is possible to create a new Admin user', () => {

        const random = Cypress._.random(1, 100000);

        const newUser = {
            nome: 'teste',
            email: `testeqa${random}@qa.com`,
            password: 'teste',
            administrador: 'true'
        };

        cy.request({
            method: 'POST',
            url: 'https://serverest.dev/usuarios',
            body: newUser,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        }).then((response) => {

            expect(response.status).to.eq(201);

            cy.log(`Email created: ${newUser.email}`);
            cy.log(`Password created: ${newUser.password}`);

            console.log('New Admin user created:', response.body);
            console.log('Email created:', newUser.email);
            console.log('Password created:', newUser.password);

        });

    });

});
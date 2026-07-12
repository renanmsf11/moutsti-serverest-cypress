describe('GET /products - List all products', () => {

    it('should list all products successfully', () => {

        cy.request({
            method: 'GET',
            url: 'https://serverest.dev/produtos'
        }).then((response) => {

            expect(response.status).to.eq(200);

            const products = response.body.produtos;

            expect(products).to.be.an('array');

            cy.log(`Products found: ${products.length}`);

            products.forEach((product, index) => {

                cy.log(`Product ${index + 1}`);
                cy.log(`ID: ${product._id}`);
                cy.log(`Name: ${product.nome}`);
                cy.log(`Price: ${product.preco}`);
                cy.log(`Description: ${product.descricao}`);
                cy.log(`Quantity: ${product.quantidade}`);

                console.log(`Product ${index + 1}`);
                console.log(`ID: ${product._id}`);
                console.log(`Name: ${product.nome}`);
                console.log(`Price: ${product.preco}`);
                console.log(`Description: ${product.descricao}`);
                console.log(`Quantity: ${product.quantidade}`);

            });

        });

    });

});
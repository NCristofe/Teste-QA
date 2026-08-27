describe('Formulario', () => {
    it('teste', () => {
        cy.login('4DM@gmail.com', '4DM');

        cy.contains('button', 'Formulários').should('be.visible').click();
        cy.contains('h1', 'Consultoria').should('be.visible');

         cy.get('#name').type('Ana Ferreira');
        cy.get('#email').type('ana.ferreira@teste.com');
        cy.get('#phone').type('11999999999');

        cy.get('select').select('In Company');

        cy.contains('label', 'Pessoa Jurídica').find('input[type="radio"]').click().should('be.checked')
        cy.contains('label', 'Pessoa Física').find('input[type="radio"]').should('be.not.checked');
        cy.get('#document').type('12345678901');

        cy.contains('label', 'Instagram').click();
        cy.contains('label', 'LinkedIn').click();
        cy.contains('label', 'Indicação de Amigo').click();

        cy.get('input[type="file"]').attachFile('arquivo-teste.pdf');

        cy.get('textarea').type('Preciso de uma consultoria para definir a melhor solução para meu projeto.');

        cy.get('input[placeholder*="tecnologia"]').type('Cypress{enter}');
        cy.get('input[placeholder*="tecnologia"]').type('JavaScript{enter}');

        cy.contains('label', /Li e aceito os termos de uso/i).click();

        cy.contains('button', 'Enviar formulário')
            .should('be.enabled')
            .click();
        cy.contains('Sucesso!').should('be.visible');

    });

    it('Validar campos obrigatórios em branco', () => {
        cy.login('4DM@gmail.com', '4DM');

        cy.contains('button', 'Formulários').should('be.visible').click();
        cy.contains('h1', 'Consultoria').should('be.visible');

        cy.contains('button', 'Enviar formulário')
            .should('be.enabled')
            .click();

        cy.contains('Digite nome e sobrenome').should('be.visible');
        cy.contains('Informe um email válido').should('be.visible');
        cy.contains('Você precisa aceitar os termos de uso').should('be.visible');

        cy.contains('Sucesso!').should('not.exist');
    });
});
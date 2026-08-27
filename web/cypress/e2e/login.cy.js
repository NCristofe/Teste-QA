describe('Login', () => {
    it('Login inválido', () => {
        cy.viewport('macbook-16');
        cy.visit('http://localhost:3000/');
        cy.get('#email').type('email@email.com');
        cy.get('#password').type('123456');
        cy.contains('button', 'Entrar').click();
        cy.contains('Acesso negado! Tente novamente.').should('be.visible');
    })
    it('Login válido', () => {
        cy.viewport('macbook-16');
        cy.visit('http://localhost:3000/');
        cy.get('#email').type('4DM@gmail.com');
        cy.get('#password').type('4DM');
        cy.contains('button', 'Entrar').click();
        cy.contains('Dashboard').should('be.visible');
    })
    it('Validar campos em branco', () => {
        cy.viewport('macbook-16');
        cy.visit('http://localhost:3000/');
        // cy.get('#email').type(' ');
        cy.get('#password').type('4DM');
        cy.contains('button', 'Entrar').click();
        cy.contains('Ei, não esqueça de digitar seu email!').should('be.visible');
    })
    it('Senha incorreta', () => {
        cy.viewport('macbook-16');
        cy.visit('http://localhost:3000/');
        cy.get('#email').type('4DM@gmail.com');
        cy.get('#password').type('4DMDAW');
        cy.contains('button', 'Entrar').click();
        cy.contains('Acesso negado! Tente novamente.').should('be.visible');
    })
    it('Senha em branco', () => {
        cy.viewport('macbook-16');
        cy.visit('http://localhost:3000/');
        cy.get('#email').type('4DM@gmail.com');
        // cy.get('#password').type('4DMDAW');
        cy.contains('button', 'Entrar').click();
        cy.contains('Você precisa de uma senha para entrar! 🔒').should('be.visible').and('have.css', 'color', 'rgb(248, 113, 113)')
    })
})
describe('Login', () => {
    it('Login inválido', () => {
        cy.viewport('macbook-16');
        cy.visit('https://practicetestautomation.com/practice-test-login/');
        cy.get('[name="username"]').type('4DM');
        cy.get('[name="password"]').type('4DMDAW');
        cy.contains('Submit').click();
        cy.contains('Your username is invalid!').should('be.visible');
    })
    it('Login válido', () => {
        cy.viewport('macbook-16');
        cy.visit('https://practicetestautomation.com/practice-test-login/');
        cy.get('[name="username"]').type('student');
        cy.get('[name="password"]').type('Password123');
        cy.contains('Submit').click();
        cy.contains('Logged In Successfully').should('be.visible');
    })
    it('Validar campos em branco', () => {
        cy.viewport('macbook-16');
        cy.visit('https://practicetestautomation.com/practice-test-login/');
        // cy.get('[name="username"]').type('student');
        cy.get('[name="password"]').type('Password123');
        cy.contains('Submit').click();
        cy.contains('Your username is invalid!').should('be.visible');
    })
    it('Usuário inválido', () => {
        cy.viewport('macbook-16');
        cy.visit('https://practicetestautomation.com/practice-test-login/');
        cy.get('[name="username"]').type('studentdwa');
        cy.get('[name="password"]').type('Password123');
        cy.contains('Submit').click();
        cy.contains('Your username is invalid!').should('be.visible');
    })
    it('Senha inválida', () => {
        cy.viewport('macbook-16');
        cy.visit('https://practicetestautomation.com/practice-test-login/');
        cy.get('[name="username"]').type('studentdwa');
        cy.get('[name="password"]').type('Password123dawdwa');
        cy.contains('Submit').click();
        cy.contains('Your username is invalid!').should('be.visible');
    })
})
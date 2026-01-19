describe('Signup', () => {
  it('passes', () => {
    cy.visit('http://localhost:8080/auth/register')

    cy.get('#firstName').type("Test");
    cy.get('#lastName').type("test");
    cy.get('#email').type("testuser@gmail.com");
    cy.get('#password1').type("Test@123");
    cy.get('button').contains('Create account').click();
  })
})
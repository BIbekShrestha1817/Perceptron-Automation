describe('Login', () => {
  it('passes', () => {
    cy.visit('http://localhost:8080/auth/login')
    cy.get('#credential').type("t");
    cy.get('#credential').type("estuser");
    cy.get('#password').type("Test@123");

    
  })
})
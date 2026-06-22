describe('Testes de Exemplo - Pipeline CI', () => {

  it('Deve acessar a página inicial com sucesso', () => {
    cy.visit('https://example.cypress.io')
    cy.title().should('include', 'Cypress')
  })

  it('Deve encontrar o link de comandos', () => {
    cy.visit('https://example.cypress.io')
    cy.contains('Commands').should('be.visible')
  })

  it('Deve navegar para a seção de ações', () => {
    cy.visit('https://example.cypress.io/commands/actions')
    cy.get('.action-email').type('teste@pipeline.com')
    cy.get('.action-email').should('have.value', 'teste@pipeline.com')
  })

})
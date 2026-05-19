/// <reference types="cypress" />

describe('Teste de inclusão', () => {
    beforeEach(() => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
    })

    it('Deve preencher e adicionar o contato', () => {
        cy.get('input[type="text"]').type('Jean Secco')
        cy.get('input[type="email"]').type('jeanseccocastro@teste.com')
        cy.get('input[type="tel"]').type('51 987654321')
        cy.get('.adicionar').click()
        cy.get('.contato').last().should('contain', 'Jean Secco')
    })

    it('Deve alterar o contato', () => {
        cy.get('.edit').last().click()
        cy.get('input')
        cy.get('input[type="text"]').type('Jean Secco')
        cy.get('.alterar').click
        cy.get('.contato').last().should('contain', 'Jean Secco')
    })

    it('Deve excluir o contato', () => {
        cy.get('.contato').last().should('contain', 'Jean Secco')
        cy.get('.delete').last().click()
        cy.get('.contato').should('not.contain', 'Jean Secco')
    })
})

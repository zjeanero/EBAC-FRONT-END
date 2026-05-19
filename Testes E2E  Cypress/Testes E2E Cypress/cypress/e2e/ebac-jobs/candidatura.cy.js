/// <reference types="cypress" />

describe('Testes para a página de cadidatura', () => {
    beforeEach(() => {
        cy.visit('https://ebac-jobs-e2e-bay.vercel.app/')
    })

    it('Deve levar o usuário até o formulário de inscrição', () => {
        cy.get('.Vaga_vagaLink__DeFkk').first().click()
        cy.get('input').should('have.length', 7)
        cy.screenshot('tela-inscricao')
    })

    it('Deve preencher o formulário de inscrição', () => {
        cy.get('.Vaga_vagaLink__DeFkk').first().click()
        cy.get('input[name="nome-completo"]').type('Jean Secco')
        cy.get('input[name="email"]').type('jeanseccocastro@teste.com')
        cy.get('input[name="telefone"]').type('51 12345678')
        cy.get('input[name="endereco"]').type('rua jeste, bairro cypres, porto alegre-rs')
        cy.get('#linux').check()
        cy.get('select[name="escolaridade"]').select('outros')
        cy.get('.Aplicacao_button__tw2AE').click()

        cy.on('windows:alert', (conteudo) => {
            expect(conteudo).contain('Obrigado pela candidatura!')
        })
        
        cy.screenshot('tela-inscricao-preenchido')
    })
})
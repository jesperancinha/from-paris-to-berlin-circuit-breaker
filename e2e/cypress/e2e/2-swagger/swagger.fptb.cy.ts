describe('Swagger Tests Webservice', () => {
    const baseUrl = Cypress.config('baseUrl')
    const exposedHost = Cypress.expose('host');
    const exposedPort = Cypress.expose('port');
    const host = exposedHost ? exposedHost : 'localhost';
    const port = exposedPort ? exposedPort : '8080';

    it('shows swagger', () => {
        const path = `/api/fptb/webjars/swagger-ui/index.html`;
        const baseHost = exposedHost ? `http://${host}:${port}` : baseUrl;
        cy.visit(`${baseHost}${path}`);
        cy.contains('OpenAPI definition', {timeout: 10000}).should('not.be.null');
        cy.wait(1000);
        cy.get('div[class="servers"] > label > select > option').should('have.value', 'http://localhost:9000/api/fptb')
    });

})
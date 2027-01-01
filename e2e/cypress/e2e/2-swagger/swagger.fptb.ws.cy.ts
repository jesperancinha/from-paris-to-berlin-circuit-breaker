describe('Swagger Tests Web Sockets', () => {
    const baseUrl = Cypress.config('baseUrl')
    const exposedHost = Cypress.expose('host');
    const exposedPort = Cypress.expose('port');
    const host = exposedHost ? exposedHost : 'localhost';
    const port = exposedPort ? exposedPort : '8081';
    const path = exposedPort ? '/api/fptb/broker/ws/swagger-ui/index.html' : '/api/fptb/swagger-ui/index.html';

    it('shows swagger', () => {
        let baseHost = exposedHost ? `http://${host}:${port}` : baseUrl;
        cy.visit(`${baseHost}${path}`);
        cy.contains('OpenAPI definition', {timeout: 10000}).should('not.be.null');
        cy.wait(1000);
        cy.get('div[class="servers"] > label > select > option').should('have.value', 'http://localhost:9000/api/fptb')
    });
})
/// <reference types="cypress" />

import LoginPage from '../Test/LoginPage';



describe('Login and Logout Test (POM)', () => {

    const loginPage = new LoginPage();

    const loginName = 'staticuser999';
    const password = 'siva@123';
    const expectedWelcomeText = 'Welcome back siva';

    it('Should successfully login and then logout a registered user', () => {
        loginPage.navigate();

        loginPage.login(loginName, password);

        loginPage.getWelcomeMessage()
            .should('be.visible')
            .and('contain', expectedWelcomeText);

        loginPage.logout();

        cy.url().should('include', 'account/logout');

        // Verify the main logout heading
       // cy.xpath("//span[@class='maintext']").should('contain', 'ACCOUNT LOGOUT');

        // Verify the login/register link reappears
        loginPage.getLoginOrRegisterLink().should('contain', 'Login or register');
    });
});




















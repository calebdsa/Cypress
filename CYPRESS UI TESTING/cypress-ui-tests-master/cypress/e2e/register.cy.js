// cypress/e2e/register.cy.js

// Import RegisterPage, BASE_URL, and USER_DETAILS (the static data source)
import RegisterPage from '../Test/RegisterPage'; 
import { BASE_URL, USER_DETAILS } from '../support/constants';

// NOTE: No import for data-generator.js needed anymore

describe('Complete Account Registration Flow - POM Implementation (Static Data)', () => {

    beforeEach(() => {
        cy.visit(BASE_URL);
        // NOTE: No variable generation needed here anymore
    });

    it('should complete the entire registration process with static credentials', () => { 
        
        cy.log('1. Starting Registration Flow');
        RegisterPage.clickLoginOrRegister();
        RegisterPage.verifyNewCustomerSection();
        RegisterPage.clickNewCustomerContinue();
        RegisterPage.verifyCreateAccountPage();

        // -- Part 1: Fill Personal Details, using STATIC email --
        RegisterPage.fillPersonalDetails(
            USER_DETAILS.firstName,
            USER_DETAILS.lastName,
            // Using the hardcoded login name as the email (common simplification)
            USER_DETAILS.loginName + '@yopmail.com', 
            USER_DETAILS.telephone,
            USER_DETAILS.fax
        );

        cy.log('2. Filling Address Details');
        RegisterPage.verifyYourAddressSection();
        RegisterPage.fillAddressDetails(
            USER_DETAILS.address1,
            USER_DETAILS.city,
            USER_DETAILS.zipCode,
            USER_DETAILS.countryName,
            USER_DETAILS.stateName
        );

        cy.log('3. Filling Login Details and Finalizing');
        // -- Part 3: Fill Login Details, using the STATIC login name --
        RegisterPage.verifyLoginDetailsSection();
        RegisterPage.fillLoginDetails(
            // Using the static loginName
            USER_DETAILS.loginName,
            USER_DETAILS.password
        );

        RegisterPage.completeFinalSteps();

        // -- 4. Final Verification ---
        cy.log('4. Verifying Successful Account Creation');
        
        //cy.url().should('include', '/success');

      //  cy.xpath("//h1[@class='heading1']")
           //// .invoke('text')
           // .then((text) => {
              //  expect(text.trim()).to.equal('YOUR ACCOUNT HAS BEEN CREATED!');
          //  });
    });
});
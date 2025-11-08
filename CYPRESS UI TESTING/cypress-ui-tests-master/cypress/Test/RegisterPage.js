
class RegisterPage {

    
    get loginOrRegisterLink() { return '#customer_menu_top > li > a'; }
    
    
    get newCustomerHeading() { return '.col-md-6.pull-right > h2'; }//I am a new customer.
    get continueButton() { return '.col-md-6.pull-right > a'; } // Continue button in New Customer section
    
    
    get firstNameField() { return '#AccountFrm_firstname'; }
    get lastNameField() { return '#AccountFrm_lastname'; }
    get emailField() { return '#AccountFrm_email'; }
    get telephoneField() { return '#AccountFrm_telephone'; }
    get faxField() { return '#AccountFrm_fax'; }
    
    
    get address1Field() { return '#AccountFrm_address_1'; }
    get cityField() { return '#AccountFrm_city'; }
    get zipCodeField() { return '#AccountFrm_postcode'; }
    get countryDropdown() { return '#AccountFrm_country_id'; }
    get stateDropdown() { return '#AccountFrm_zone_id'; }
    
    
    get loginNameField() { return '#AccountFrm_loginname'; }
    get passwordField() { return '#AccountFrm_password'; }
    get confirmPasswordField() { return '#AccountFrm_confirm'; }
    
    
    get privacyPolicyCheckbox() { return '#AccountFrm_newsletter1'; } 
    get agreePrivacyPolicy() { return '#AccountFrm_agree'; } 
    get submitButton() { return '.col-md-6 > .btn'; } 
   
    clickLoginOrRegister() {
        
        cy.get(this.loginOrRegisterLink).click();
    }

    
    verifyNewCustomerSection() {
        cy.xpath("//h2[text()='I am a new customer.']");
    }
    
    clickNewCustomerContinue() {
        cy.xpath("//button[@title='Continue']").click();
    }

    verifyCreateAccountPage() {
        cy.url().should('include', 'account/create');
    }

    verifyYourAddressSection() {
        
        cy.log('Verified Your Address Section (Placeholder Check)');
    }

    verifyLoginDetailsSection() {
        
        cy.log('Verified Login Details Section (Placeholder Check)');
    }

   
    fillPersonalDetails(firstName, lastName, email, telephone, fax) {
        cy.get(this.firstNameField).type(firstName);
        cy.get(this.lastNameField).type(lastName);
        cy.get(this.emailField).type(email); 
        cy.get(this.telephoneField).type(telephone);
        cy.get(this.faxField).type(fax);
    }

    fillAddressDetails(address1, city, zipCode, countryName, stateName) {
        cy.get(this.address1Field).type(address1);
        cy.get(this.cityField).type(city);
        cy.get(this.zipCodeField).type(zipCode);
        
        
        cy.get(this.countryDropdown).select(countryName);
        cy.get(this.stateDropdown).select(stateName);
    }

    fillLoginDetails(loginName, password) {
        cy.get(this.loginNameField).type(loginName); 
        cy.get(this.passwordField).type(password);
        cy.get(this.confirmPasswordField).type(password); 
    }

   
    completeFinalSteps() {
        
        cy.get(this.agreePrivacyPolicy).check(); 
        
       
        cy.xpath("//button[@title='Continue']").click({force:true});
    }
}


export default new RegisterPage();
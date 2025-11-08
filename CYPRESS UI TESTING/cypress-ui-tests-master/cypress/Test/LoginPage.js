class LoginPage {
    
    getLoginOrRegisterLink() {
        
        return cy.get('#customer_menu_top');
    }

    getLoginNameField() {
        
        return cy.get('#loginFrm_loginname');
    }

    getPasswordField() {
       
        return cy.get('#loginFrm_password');
    }

    getAccountDropdown(){
        return cy.xpath("//a[text()='Home']");
    }

    getLoginButton() {
       
        return cy.get('button[title="Login"]');
    }

    getWelcomeMessage() {
        
        return cy.xpath("//div[text()='Welcome back siva']");
    }

   
         getLoginOrRegisterLink() {
       
        return cy.get('#customer_menu_top');
    }

    getLogoutLink() {
        // Selector for the 'Logout' link in the dropdown menu
        return cy.xpath("//ul[@id='main_menu']/li[2]/ul//a[@href='https://automationteststore.com/index.php?rt=account/logout']");
    }

    

    // 2. Define action methods
    navigate() {
        // Visit the base URL (assuming it's configured in cypress.config.js)
        cy.visit('https://automationteststore.com/');
    }

    login(username, password) {
        // Clicks the login link
        this.getLoginOrRegisterLink().click();

        // Enters credentials and clicks login
        this.getLoginNameField().type(username);
        this.getPasswordField().type(password);
        this.getLoginButton().click();
    }

    logout() {
        // Clicks the Account dropdown, then the Logout link
       this.getAccountDropdown().click();
      // this. getLoginOrRegisterLink().click;
        this.getLogoutLink().click({force:true});
    }
}

// Export the class so it can be used in your spec files
export default LoginPage;
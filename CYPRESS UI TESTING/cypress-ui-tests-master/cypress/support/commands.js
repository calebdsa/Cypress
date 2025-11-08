// cypress/support/utils/constants.js

export const BASE_URL = 'https://automationteststore.com/';

// Test Data for Registration
export const USER_DETAILS = {
    // Personal Details
    firstName: 'siva',
    lastName: 'kumar',
    //REMOVE the email line here, as it will be generated dynamically
    
    // Address Details (KEEP THESE)
    address1: '7th,cross Rm colony', 
    city: 'Dindigul',
    zipCode: '1234',
    countryName: 'India',          
    stateName: 'Tamilnadu',        
    
    // Login Details (KEEP ONLY THE PASSWORD)
    // REMOVE the loginName line here, as it will be generated dynamically
    password: 'siva@123',
};
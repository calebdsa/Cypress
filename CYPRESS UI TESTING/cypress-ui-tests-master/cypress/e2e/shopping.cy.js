// cypress/e2e/shopping.cy.js

import ShoppingPage from '../Test/ShoppingPage';
import { BASE_URL } from '../support/constants'; // Reuses BASE_URL

const SHOPPING_DATA = {
    shoeQty: 3,
    bambaQty: 5,
    lotionQty: 4,
    aquaQty: 5,
};

describe('Multi-Category Shopping Flow', () => {
    beforeEach(() => {
        cy.visit(BASE_URL);
    });

    it('should add multiple items from different categories to the shopping cart', () => {
        
        cy.log('1. Starting Shoes Flow');
        ShoppingPage.navigateToShoes();
       
        ShoppingPage.addHighWedgeHeelToCart(SHOPPING_DATA.shoeQty);
        cy.log('Shoes added to cart.');
       

        cy.log('2. Starting Makeup/Cheeks Flow');
        ShoppingPage.navigateToCheeks();
        ShoppingPage.verifyProductCategoryPage('Cheeks');
        ShoppingPage.addBenefitBellaBambaToCart(SHOPPING_DATA.bambaQty);
        cy.log('Benefit Bella Bamba added to cart.');
        
       
        cy.log('3. Starting Skincare/Face Flow');
        ShoppingPage.navigateToFace();
        ShoppingPage.verifyProductCategoryPage('Face');
        ShoppingPage.addJasminNoirToCart(SHOPPING_DATA.lotionQty);
        cy.log('Jasmin Noir Body Lotion added to cart.');

    

        cy.log('4. Starting Fragrance/Women Flow');
        ShoppingPage.navigateToWomenFragrance();
        ShoppingPage.verifyProductCategoryPage('Women');
        ShoppingPage.addBvlGariAquaToCart(SHOPPING_DATA.aquaQty);
        cy.log('Bvlgari Aqua added to cart.');
        cy.log('All items successfully added to the shopping cart.');
    });
});
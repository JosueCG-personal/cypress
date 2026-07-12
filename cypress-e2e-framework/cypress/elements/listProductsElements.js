class ProductList {
    elementsListProduct = {
        product01: () => cy.get('#item_4_title_link > .inventory_item_name'),
        btnAddCart: () => cy.get(':nth-child(1) > .pricebar > .btn_primary'),
        productName: () => cy.get('#item_4_title_link > .inventory_item_name'),
        productDescription: () => cy.get(':nth-child(1) > .inventory_item_label > .inventory_item_desc'),
        productPrice: () => cy.get(':nth-child(1) > .pricebar > .inventory_item_price'),
        cart: () => cy.get('#shopping_cart_container > a > svg > path'),
        cartProd: () => cy.get('#cart_contents_container > div > div.cart_list > div.cart_item'),
        cartProdName: () => cy.get('#item_4_title_link > div'),
        cartProdDescrition: () => cy.get('#cart_contents_container > div > div.cart_list > div.cart_item > div.cart_item_label > div.inventory_item_desc'),
        cartProdPrice: () => cy.get('#cart_contents_container > div > div.cart_list > div.cart_item > div.cart_item_label > div.item_pricebar > div'),
        cartProdCheckOut: () => cy.get('#cart_contents_container > div > div.cart_footer > a.btn_action.checkout_button'),

    }

    elementsCheckOut={
        name: () => cy.get('#first-name'),
        lastName: () => cy.get('#last-name'),
        zipCode: () => cy.get('#postal-code'),
        btnContinue: () => cy.get('#checkout_info_container > div > form > div.checkout_buttons > input'),
        finish: () => cy.get('#checkout_summary_container > div > div.summary_info > div.cart_footer > a.btn_action.cart_button'),
        menu: () => cy.get('#menu_button_container > div > div:nth-child(3) > div > button'),
        logOut: () => cy.get('#logout_sidebar_link')
    }

    productAddToCart(name, description, price){
        this.elementsListProduct.product01().should('be.visible');
        this.elementsListProduct.productName().should('be.visible').and('have.text', name);
        this.elementsListProduct.productDescription().should('be.visible').and('have.text', description);
        this.elementsListProduct.productPrice().should('be.visible').and('have.text', price);
        this.elementsListProduct.btnAddCart().should('be.visible');
        this.elementsListProduct.btnAddCart().click();
    }

    cartProduct(name, description, price){
        this.elementsListProduct.cart().click();
        this.elementsListProduct.cartProd().should('be.visisble');
        this.elementsListProduct.cartProdName().should('be.visible').and('have.text', name);
        this.elementsListProduct.cartProdDescrition().should('be.visible').and('have.text', description);
        this.elementsListProduct.cartProdPrice().should('be.visible').and('have.text', price);
        this.elementsListProduct.cartProdCheckOut().click();
    }

    checkOutProduct(name, lastName, zipCode){
        this.elementsCheckOut.name().type(name);
        this.elementsCheckOut.lastName().type(lastName);
        this.elementsCheckOut.zipCode().type(zipCode);
        this.elementsCheckOut.btnContinue().click();
        this.elementsCheckOut.finish().click();
    }

    CerrarSesion(){
        this.elementsCheckOut.menu().click();
        this.elementsCheckOut.logOut().click();
    }
}
module.exports = new ProductList();
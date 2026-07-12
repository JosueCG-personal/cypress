class LogIn {
    elements = {
        user: ()  => cy.get('#user-name'),
        password: () => cy.get('#password'),
        btnLogIn: () => cy.get('#login-button') 
    }

    openPage(url){
        cy.visit(url)
    }

    logIn(user, pass){
        this.elements.user().type(user);
        this.elements.password().type(pass);
        this.elements.btnLogIn().click();
    }
}

module.exports = new LogIn();
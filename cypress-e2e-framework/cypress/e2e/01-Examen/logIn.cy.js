import logInElemnts from '../../elements/logInExamElements'
import listProducts from '../../elements/listProductsElements'
import dataLog from '../../fixtures/examen.json'

describe('Examen SauceDemo', function(){
    beforeEach(function(){
        logInElemnts.openPage(dataLog.url)
    })

    it('Iniciar sesion', () => {
        logInElemnts.logIn(dataLog.user, dataLog.password)
    })

    it('Agregar producto al carrito', () => {
        listProducts.productAddToCart(dataLog.productName, dataLog.productDescription, dataLog.productPrice)
    })

    it('Valida carrito de compra', () => {
        listProducts.cartProduct(dataLog.productName, dataLog.productDescription, dataLog.productPrice);
    })

    it('Reliza compra', () => {
        listProducts.checkOutProduct(dataLog.name, dataLog.lastName, dataLog.zipCode);
    })

    it('Cerrar Sesion', () => {
        listProducts.CerrarSesion();
    })
})
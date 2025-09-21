import {addToCart, cart, loadFromStorage} from '../../data/cart.js'


describe('test suite: addToCart test', () => {

    const productId3 = 'id4'
   
    it('adds an existing product to a cart', () => {

        spyOn(localStorage, 'setItem');


        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: productId3,
                quantity: 1,
                deliveryOptionId: '3'
            }]);
        });
        loadFromStorage();

        addToCart(productId3);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual(productId3);
        expect(cart[0].quantity).toEqual(2);
    })

    it('adds a new product to the cart', () => {

        spyOn(localStorage, 'setItem');


        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([]);
        });
        loadFromStorage();

        addToCart(productId3);
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual(productId3);
        expect(cart[0].quantity).toEqual(1);
    })
})


import {addToCart, cart, loadFromStorage} from '../../data/cart.js'
import { deliveryOptions } from '../../data/deliveryOptions.js';

describe('test suite: addToCart test', () => {

    it('adds an existing product to a cart', () => {

        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([{
                productId: '1d4',
                quantity: 1,
                deliveryOptionId: '3'
            }]);
        });
        loadFromStorage();

        addToCart('id4');
        expect(selectElement.value).toEqual('2'),
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('id4');
        expect(cart[0].quantity).toEqual(2);
    })

    it('adds a new product to the cart', () => {

        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([]);
        });
        loadFromStorage();

        addToCart('id4');
        expect(selectElement.value).toEqual('1'),
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
        expect(cart[0].productId).toEqual('id4');
        expect(cart[0].quantity).toEqual(1);
    })
})
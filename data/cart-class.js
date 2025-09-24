//Use PascalCase for variables that generate objects
export class Cart {

    cartItems;
    #localStorageKey;

    constructor(localStorageKey) {
        this.#localStorageKey = localStorageKey;
        this.#loadFromStorage(); 
    }

    #loadFromStorage() {
        this.cartItems= JSON.parse(localStorage.getItem(this.#localStorageKey)) 

        if(!this.cartItems) {
            this.cartItems =  [{
                productId: 'id4',
                quantity: 1,
                deliveryOptionId: '3'
            }];
        }
    }

    saveToLocalStorage() {
        localStorage.setItem(this.#localStorageKey, JSON.stringify(this.cartItems));
    }

    addToCart(productId) {
        let matchingItem;
        const deliveryOptionId = '3';

        const selectElement = document.querySelector(`.js-quantity-selector-${productId}`);
        const selectedValue = selectElement ? Number(selectElement.value) || 1 : 1;

        this.cartItems.forEach((cartItem) => {    
            if(productId === cartItem.productId) {
                matchingItem = cartItem;
            }
        });

        if (matchingItem) {
            matchingItem.quantity += selectedValue;
        } else {
            this.cartItems.push({
                productId: productId,
                quantity: selectedValue,
                deliveryOptionId: deliveryOptionId
            });
        }
            
        this.saveToLocalStorage();
    }

    removeFromCart(productId) {
        const newCart = [];
        
        this.cartItems.forEach((cartItem) => {
            if(cartItem.productId !== productId) {
                newCart.push(cartItem);
            }
        });

        this.cartItems = newCart;
        localStorage.removeItem(this.#localStorageKey);

        this.saveToLocalStorage();
    } 

    
    updateDeliveryOption(productId, deliveryOptionId) {
        let matchingItem;

        this.cartItems.forEach((cartItem) => {    
            if(productId === cartItem.productId) {
                matchingItem = cartItem;
            }
        });

        matchingItem.deliveryOptionId = deliveryOptionId;

        this.saveToLocalStorage();
    }
}

const cart = new Cart('cart-oop');
const businessCart = new Cart('cart-business');

console.log(cart);
console.log(businessCart);
console.log(businessCart instanceof Cart);

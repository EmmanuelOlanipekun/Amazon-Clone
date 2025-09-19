function Cart(localStorageKey) {
    const cart = {
        cartItems: undefined,

        loadFromStorage() {
            this.cartItems= JSON.parse(localStorage.getItem(localStorageKey)) 

            if(!this.cartItems) {
                this.cartItems =  [{
                    productId: 'id4',
                    quantity: 1,
                    deliveryOptionId: '3'
            }];
            }
        },

        saveToLocalStorage() {
            localStorage.setItem(localStorageKey, JSON.stringify(this.cartItems));
        },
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
        }, 

        removeFromCart(productId) {
            const newCart = [];
            
            this.cartItems.forEach((cartItem) => {
                if(cartItem.productId !== productId) {
                    newCart.push(cartItem);
                }
            });

            this.cartItems = newCart;
            localStorage.removeItem(localStorageKey);

            this.saveToLocalStorage();
        }, 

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
    };

    return cart;
}

const cart = Cart('cart-oop');
const businessCart = Cart('cart-business');

cart.loadFromStorage(); 
businessCart.loadFromStorage();

console.log(cart);
console.log(businessCart);






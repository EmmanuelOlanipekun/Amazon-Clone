export let cart = [{
    productId: 'id3',
    quantity: 2
}, {
    productId: 'id4',
    quantity: 2
}];

 export function addToCart(productId) {
    let matchingItem;

    const selectElement = document.querySelector(`.js-quantity-selector-${productId}`);
    const selectedValue = Number(selectElement.value);

    cart.forEach((cartItem) => {    
        if(productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    });

    if (matchingItem) {
        matchingItem.quantity += selectedValue;
    } else {
        cart.push({
            product: productId,
            quantity: selectedValue
        });
    }

    const message =  document.querySelector(`.js-added-to-cart-${productId}`);
    message.classList.add('added-message');

    setTimeout(() => {
        message.classList.remove('added-message')
    }, 2000);
};

export function removeFromCart(productId) {
    const newCart = [];
    
    cart.forEach((cartItem) => {
        if(cartItem.productId !== productId) {
            newCart.push(cartItem);
        }
    });

    cart = newCart;
}


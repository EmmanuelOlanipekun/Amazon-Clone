export let cart;

loadFromStorage();

export function loadFromStorage() {
    cart  = JSON.parse(localStorage.getItem('cart')) 
    if(!cart) {
        cart =  [];
    }
}

function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}   
    

export function addToCart(productId) {
    let matchingItem;
    const deliveryOptionId = '3';

    const selectElement = document.querySelector(`.js-quantity-selector-${productId}`);
    const selectedValue = selectElement ? Number(selectElement.value) || 1 : 1;

    cart.forEach((cartItem) => {    
        if(productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    });

    if (matchingItem) {
        matchingItem.quantity += selectedValue;
    } else {
        cart.push({
            productId: productId,
            quantity: selectedValue,
            deliveryOptionId: deliveryOptionId
        });
    }

    
    const message =  document.querySelector(`.js-added-to-cart-${productId}`);
    message.classList.add('added-message');

    setTimeout(() => {
        message.classList.remove('added-message')
    }, 2000);
    
    saveToLocalStorage();
};

export function removeFromCart(productId) {
    const newCart = [];
    
    cart.forEach((cartItem) => {
        if(cartItem.productId !== productId) {
            newCart.push(cartItem);
        }
    });

    cart = newCart;
    localStorage.removeItem('cart');

    saveToLocalStorage();
}

export function updateDeliveryOption(productId, deliveryOptionId) {
    let matchingItem;

    cart.forEach((cartItem) => {    
        if(productId === cartItem.productId) {
            matchingItem = cartItem;
        }
    });

    matchingItem.deliveryOptionId = deliveryOptionId;

    saveToLocalStorage();
}

export function loadCart(fun) {
  const xhr = new XMLHttpRequest();

  xhr.addEventListener('load', () => {
    console.log(xhr.response);
    fun();
  })

  xhr.open('GET', 'https://supersimplebackend.dev/cart');
  xhr.send();
}
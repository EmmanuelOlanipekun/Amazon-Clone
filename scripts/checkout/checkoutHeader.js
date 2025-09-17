import { cart } from "../../data/cart.js";


export function renderCheckoutHeader() {
    let checkOutQuantity = 0;

    cart.forEach((cartItem) => {
      checkOutQuantity += cartItem.quantity; 
    });

    const html = `
        Checkout (<a class="return-to-home-link"
        href="amazon.html">${checkOutQuantity} items</a>)
       
    `;

    document.querySelector('.js-checkout-header').innerHTML = html;
}







  

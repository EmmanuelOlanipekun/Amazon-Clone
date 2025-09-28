import { renderOrderSummary } from "./checkout/order-summary.js";
import { renderPaymentSummary } from "./checkout/payment-summary.js";
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { loadProductsFetch } from "../data/products.js";
import {  loadFromStorage } from "../data/cart.js";


async function loadPage() {

    try{

        // throw "error 1";

        await Promise.all([
            loadProductsFetch(), 
            loadFromStorage()
        ])
    } catch (error) { 
        console.log('Unexpected error, please try again');
    }

    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
}

loadPage();

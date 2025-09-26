import { renderOrderSummary } from "./checkout/order-summary.js";
import { renderPaymentSummary } from "./checkout/payment-summary.js";
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";

async function loadPage() {

    try{

        // throw "error 1";

        await loadProductsFetch();

        await new Promise((resolve, reject) => {
            loadCart(() => {
                //reject('error3');
                resolve();
            });
        });

    } catch (error) { 
        console.log('Unexpected error, please try again');
    }

    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
}

loadPage();
/*
Promise.all([ 
   loadProductsFetch(), 
    new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    })

]).then((values)=> {
    console.log(values);
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
});



new Promise((resolve) => {
    loadProducts(() => {
        resolve('value1');
    });

}).then((value) => {
    console.log(value);

    return new Promise((resolve) => {
        loadCart(() => {
            resolve();
        });
    });

}).then(()=> {
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
});
*/
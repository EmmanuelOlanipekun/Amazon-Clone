export const orders = JSON.parse(localStorage.getItem('orders')) || [];

export function addOrder(order) {
  //Adds the order to the front instead of the back
  orders.unshift(order);
  saveOrderToStorage();
}

function saveOrderToStorage() {
  localStorage.setItem('orders', JSON.stringify(orders));
}

export function getOrder(orderId) {
  let matchingOrder;

  orders.forEach((order) => {
    if (order.id === orderId) {
      matchingOrder = order;
    }
  });

  return matchingOrder;
}
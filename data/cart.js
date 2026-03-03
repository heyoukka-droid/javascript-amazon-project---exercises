import {renderPaymentSummary} from '../scripts/checkout/paymentSummary.js';
import { renderCheckoutHeader } from '../scripts/checkout/checkoutHeader.js';

export let cart /* = JSON.parse(localStorage.getItem('cart'));
if (!cart)
{
  cart = [{
    productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
    quantity: 2,
    deliveryOptionId: '1'
  }, 
  {
    productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
    quantity: 2,
    deliveryOptionId: '2'
  }];
} */

loadFromStorage();

export function loadFromStorage() {
  cart = JSON.parse(localStorage.getItem('cart'));
  if (!cart)
  {
    cart = [{
      productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
      quantity: 2,
      deliveryOptionId: '1'
    }, 
    {
      productId: '15b6fc6f-327a-4ec4-896f-486349e85a3d',
      quantity: 1,
      deliveryOptionId: '2'
    }];
  }
}



/* v  save to local storage function */
function saveToStorage(){
  localStorage.setItem('cart', JSON.stringify(cart));
}


/* v  adding items to cart logic */
export function addToCart(importedProductId){
  /*                    ^ productId goes there */
  /* v  select the quantity which to add to cart (selects the right product with id) */
  //temporarily let addToCartQuantity = Number(document.querySelector(`.js-quantity-selector-${importedProductId}`).value);
  /* v  logic for dealing with duplicates */
  let matchingItem;

  cart.forEach((cartItem) => {
    if (importedProductId === cartItem.productId)
    {
      matchingItem = cartItem;
    }  
  });
  
  if (matchingItem)
  {
    matchingItem.quantity += 1/* addToCartQuantity */;
  } /* ^  dealing with duplicates */
  else {
    /* v  what each cart object item will have */
    cart.push({
      productId: importedProductId,
      quantity: 1/* addToCartQuantity */,
      deliveryOptionId: '1'
    })
  }

  saveToStorage();
}


/* v  this is same function as in the "amazon exercises", but to avoid importing
and creating a reference error due to importing from amazon exercises that hasnt finished
running yet, the duplicate is here*/



/* v  removes from the cart by making a newCart and updating the old cart */
export function removeFromCart(productId){
  const newCart = [];
  cart.forEach((cartItem) => {
    if (cartItem.productId !== productId)
    {
      newCart.push(cartItem);
    }
  })

  cart = newCart;
  renderCheckoutHeader()
  saveToStorage();
}


/* v  calculates cart's total quantity */
export function calculateCartQuantity(){
  let cartTotalQuantity = 0;
  cart.forEach((cartItem) => {
    cartTotalQuantity += cartItem.quantity;
  });
  
  return cartTotalQuantity;
}

/* v  update cart quantity clicking save link */
export function updateQuantity(importedProductId, newQuantity){
  cart.forEach((cartItem) => {
    if(cartItem.productId === importedProductId)
    {
      if ((newQuantity > 0) && (newQuantity < 1000))
      {
        cartItem.quantity = newQuantity;
        /* v  update html display */
        document.querySelector(`.js-quantity-label-${importedProductId}`).innerHTML = newQuantity;
      }

      console.log(cart);
      renderCheckoutHeader()
      renderPaymentSummary();
      saveToStorage();
    }
   
  })
}


export function updateDeliveryOption(importedProductId, deliveryOptionId){
  let matchingItem;

  cart.forEach((cartItem) => {
    if (importedProductId === cartItem.productId)
    {
      matchingItem = cartItem;
    }  
  });
  
  matchingItem.deliveryOptionId = deliveryOptionId;
  saveToStorage();
}
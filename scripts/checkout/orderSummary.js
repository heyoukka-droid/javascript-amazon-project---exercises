import {cart, removeFromCart, calculateCartQuantity, 
  updateQuantity, updateDeliveryOption} from '../../data/cart.js';
import {products, getProduct} from '../../data/products.js';
import { formatCurrency } from '../utils/money.js';
import {hello} from 'https://unpkg.com/supersimpledev@1.0.1/hello.esm.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import {deliveryOptions, getDeliveryOption, 
  calculateDeliveryOption} from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';
import { renderCheckoutHeader } from './checkoutHeader.js';

export function renderOrderSummary(){

  /* v  generate html for each cart item */
  let cartSummaryHTML = '';

  cart.forEach((cartItem) => {
    const productId = cartItem.productId;
    /* ^  takes cart items product id */
    const matchingProduct = getProduct(productId);
    /* console.log(matchingProduct, 'matching product'); */

    const deliveryOptionId = cartItem.deliveryOptionId;
    const deliveryOption = getDeliveryOption(deliveryOptionId);

    const dateString = calculateDeliveryOption(deliveryOption);
      

    cartSummaryHTML +=
    `
    <div class="cart-item-container js-cart-item-container js-cart-item-container-${matchingProduct.id}">
        <div class="delivery-date">
          Delivery date: ${dateString}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image"
            src="${matchingProduct.image}">

          <div class="cart-item-details">
            <div class="product-name js-test-product-name-${matchingProduct.id}">
              ${matchingProduct.name}
            </div>
            <div class="product-price js-product-price-test-${matchingProduct.id}">
              $${formatCurrency(matchingProduct.priceCents)}
            </div>
            <div class="product-quantity js-product-quantity-${matchingProduct.id}">
              <span>
                Quantity: <span class="quantity-label js-quantity-label-${matchingProduct.id}"
                >${cartItem.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary js-update-link"
              data-product-id="${matchingProduct.id}">
                Update
              </span>
              <input class="quantity-input js-quantity-input-${matchingProduct.id}"
              data-product-id="${matchingProduct.id}"> 
              <span class="save-quantity-link link-primary js-save-quantity-link"
              data-product-id="${matchingProduct.id}">Save</span>

              <span class="delete-quantity-link link-primary js-delete-link 
                js-delete-link-${matchingProduct.id}" 
              data-product-id="${matchingProduct.id}">
                Delete
              </span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">
              Choose a delivery option:
            </div>
            ${deliveryOptionsHTML(matchingProduct, cartItem)}
          </div>
        </div>
      </div>
    `;
  });

  function deliveryOptionsHTML(matchingProduct, cartItem){
    let html = '';
    deliveryOptions.forEach((deliveryOption, index) => {
      const dateString = calculateDeliveryOption(deliveryOption);

      const priceString = 
        deliveryOption.priceCents === 0 ? 'FREE' : 
        `$${formatCurrency(deliveryOption.priceCents)} -`;

      const isChecked = deliveryOption.id === cartItem.deliveryOptionId;

      html +=
      `
        <div class="delivery-option js-delivery-option
        js-test-deliveryoption-${matchingProduct.id}-${deliveryOption.id}"
          data-product-id="${matchingProduct.id}"
          data-delivery-option-id="${deliveryOption.id}">
          <input type="radio" ${isChecked ? 'checked' : ''}
            class="delivery-option-input 
            js-test-deliveryoption-input-${matchingProduct.id}-${deliveryOption.id}"
            name="delivery-option-${matchingProduct.id}">
          <div>
            <div class="delivery-option-date">
              ${dateString}
            </div>
            <div class="delivery-option-price">
              ${priceString} Shipping
            </div>
          </div>
        </div>
      `
    });

    return html;
  }

  /* v  turns it into actual html */
  document.querySelector('.js-order-summary').innerHTML = cartSummaryHTML;

  


  /* v  create delete product link */
  document.querySelectorAll('.js-delete-link').forEach((link) => {
    link.addEventListener('click', () => {
      const productId = link.dataset.productId;
      removeFromCart(productId); /* removes the cart item from cart*/
      let container = document.querySelector(`.js-cart-item-container-${productId}`);
      /* ^  log the item that was deleted */
      /* console.log(container) */
      
      //container.remove(); /* removes DOM object */
      let cartItemToSplice = 0;
      cart.forEach((cartItem) => {
        if (productId === cartItem.productId)
        {
          cart.splice(cartItemToSplice, 1)
        }
      cartItemToSplice++;
      });

      renderOrderSummary();
      /* console.log(cart); */
    })
    
  })


  /* v  add a button for all update links */
  document.querySelectorAll('.js-update-link').forEach((updateLink) => {
    updateLink.addEventListener('click', () => {
      const productId = updateLink.dataset.productId;
      /* console.log(productId); */

      let container = 
      document.querySelector(`.js-cart-item-container-${productId}`);
      container.classList.add('is-editing-quantity');
      
      
    });
  })


  /* v  saves the input quantity & func updateQuantity changes the carts quantity & displays it */
  function changeQuantity(importedProductId){
    let container = /* v  selects specific product. didnt fit so its in the next line */
    document.querySelector(`.js-cart-item-container-${importedProductId}`);
    /* v  hides the input box and save link */
    container.classList.remove('is-editing-quantity');

    /* v  get inputfield's value */
    let inputElement = document.querySelector(`.js-quantity-input-${importedProductId}`);
    /* v  get turn input fields value to number */
    let inputValue = Number(inputElement.value);
    /* v  save new quantity to cart item */
    updateQuantity(importedProductId, inputValue);  
  }


  /* v  add a button for all save links */
  document.querySelectorAll('.js-save-quantity-link').forEach((saveLink) => {
    /* v  on click "save" -> save input quantity */
    saveLink.addEventListener('click', () => {
      const productId = saveLink.dataset.productId; /* get product id */
    
      changeQuantity(productId);
    })
  })


  /* v  add on enter works for saving */
  document.querySelectorAll(`.quantity-input`).forEach((quantityInput) => {
    quantityInput.addEventListener('keydown', (event) => {
      const productId = quantityInput.dataset.productId;
      if (event.key === 'Enter')
      {
        changeQuantity(productId);
      }
      
    })
  })


  /* v  add choose a delivery option */
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const productId = element.dataset.productId;
      const deliveryOptionId = element.dataset.deliveryOptionId;
      updateDeliveryOption(productId, deliveryOptionId); /* save delivery option */
      renderOrderSummary();
      renderPaymentSummary();
    })
  })


  renderCheckoutHeader()
}

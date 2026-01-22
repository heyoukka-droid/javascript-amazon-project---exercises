import { cart } from "../../data/cart.js";
import { getProduct } from "../../data/products.js";

export function renderCheckoutHeader(){
  let totalItemsQuantity = 0;

  cart.forEach((cartItem) => {
      const product = getProduct(cartItem.productId);
      
      totalItemsQuantity += cartItem.quantity;
    });
    console.log(totalItemsQuantity)

  const checkoutHeaderHTML = 
  `
    <div class="header-content">
      <div class="checkout-header-left-section">
        <a href="amazon exercises.html">
          <img class="amazon-logo" src="images/amazon-logo.png">
          <img class="amazon-mobile-logo" src="images/amazon-mobile-logo.png">
        </a>
      </div>

      <div class="checkout-header-middle-section">
        Checkout (<a class="return-to-home-link"
          href="amazon exercises.html">${totalItemsQuantity}</a>)
      </div>

      <div class="checkout-header-right-section">
        <img src="images/icons/checkout-lock-icon.png">
      </div>
    </div>
  `

  document.querySelector('.js-checkout-header').innerHTML = checkoutHeaderHTML;
}


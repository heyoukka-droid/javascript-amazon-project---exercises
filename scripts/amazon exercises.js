import {cart} from '../data/cart.js';
import {products} from '../data/products.js';

/* v  generate html */
let displayProductsHTML = ''; 

products.forEach((products) => {
  displayProductsHTML += `
    <div class="product-container">
      <div class="product-image-container">
        <img class="product-image"
          src="${products.image}">
      </div>

      <div class="product-name limit-text-to-2-lines">
        ${products.name}
      </div>

      <div class="product-rating-container">
        <img class="product-rating-stars"
          src="images/ratings/rating-${products.rating.stars * 10}.png">
        <div class="product-rating-count link-primary">
          ${products.rating.count}
        </div>
      </div>

      <div class="product-price">
        $${(products.priceCents / 100).toFixed(2)}
      </div>

      <div class="product-quantity-container">
        <select class="js-quantity-selector-${products.id}">
          <option selected value="1">1</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
          <option value="6">6</option>
          <option value="7">7</option>
          <option value="8">8</option>
          <option value="9">9</option>
          <option value="10">10</option>
        </select>
      </div>

      <div class="product-spacer"></div>

      <div class="added-to-cart js-added-to-cart-message-${products.id}">
        <img src="images/icons/checkmark.png">
        Added
      </div>

      <button class="add-to-cart-button button-primary js-add-to-cart"
      data-product-id="${products.id}">
        Add to Cart
      </button>
    </div>
  `
});

console.log(displayProductsHTML);
/* v  makes the generated html show on screen */
document.querySelector('.js-products-grid').innerHTML = displayProductsHTML;


/* v  adding items to cart logic */
function addToCart(importedProductId){
  /*                    ^ productId goes there */
  /* v  select the quantity which to add to cart (selects the right product with id) */
  let addToCartQuantity = Number(document.querySelector(`.js-quantity-selector-${importedProductId}`).value);
  /* v  logic for dealing with duplicates */
  let matchingItem;
  cart.forEach((cartItem) => {
    if (importedProductId === cartItem.productId)
    {
      matchingItem = cartItem;
    }  
  })

  if (matchingItem)
  {
    matchingItem.quantity += addToCartQuantity;
  } /* ^  dealing with duplicates */
  else {
    cart.push({
      productId: importedProductId,
      quantity: addToCartQuantity
    })
  }
}


function updateCartQuantity (){
  let cartTotalQuantity = 0;
  cart.forEach((cartItem) => {
    cartTotalQuantity += cartItem.quantity;
  });
  
  /* v  display cartQuantity */
  document.querySelector('.js-cart-quantity').innerHTML = cartTotalQuantity;
}


function addedText(importedTimeoutId, importedProductId){
  /* v  added text */
  document.querySelector(`.js-added-to-cart-message-${importedProductId}`).classList.add('css-display-added-text');
  
  /* v  reset text removing timer */ 
  clearTimeout(importedTimeoutId);
  /* v  remove added text */
  importedTimeoutId = setTimeout(() => {
    document.querySelector(`.js-added-to-cart-message-${importedProductId}`).classList.remove('css-display-added-text')
  }, 2000);
}


/* v  make add to cart button functional */
document.querySelectorAll('.js-add-to-cart').forEach((button) => {
  let timeoutId; /* saves timeout id */
  button.addEventListener('click', () => {
    const productId = button.dataset.productId;
    //const { productId } = button.dataset; // 13h destructured version
    
    addedText(timeoutId, productId);
    
    
    addToCart(productId);

    console.log(button.dataset)

    updateCartQuantity();

    console.log(cart)
  })
})

/* ^  generate html */ 


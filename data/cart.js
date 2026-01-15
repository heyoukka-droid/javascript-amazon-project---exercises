export const cart = [
  
];


/* v  adding items to cart logic */
export function addToCart(importedProductId){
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
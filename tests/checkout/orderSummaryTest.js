import {renderOrderSummary} from '../../scripts/checkout/orderSummary.js';
import {cart, loadFromStorage} from "../../data/cart.js";

describe('test suite: renderOrderSummary', () => {

  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';
  const productName1 = "Black and Gray Athletic Cotton Socks - 6 Pairs";
  const productName2 = "Intermediate Size Basketball";

  const product1Price = "$10.90";
  const product2Price = "$20.95";


  beforeEach(() => {
    spyOn(localStorage, 'setItem');

    document.querySelector('.js-test-container').innerHTML = `
      <div class="js-order-summary"></div>
      <div class="js-checkout-header"></div>
    `;


    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: productId1,
        quantity: 2,
        deliveryOptionId: '1'
      }, 
      {
        productId: productId2,
        quantity: 1,
        deliveryOptionId: '2'
      }]);
    });

    loadFromStorage();
    renderOrderSummary();

  });

  
  afterEach(() => {
    document.querySelector('.js-test-container').innerHTML = `
      `;
    /* console.log(cart, 'after cart summary') */
  });


  /* it('displays the cart', () => {
    console.log('test 1 orderSummaryTest')
    
    
    expect(
      document.querySelectorAll('.js-cart-item-container').length)
        .toEqual(2)
    expect(
      document.querySelector(`.js-product-quantity-${productId1}`).innerText)
        .toContain('Quantity: 2')
    expect(
      document.querySelector(`.js-product-quantity-${productId2}`).innerText)
        .toContain('Quantity: 1')

    expect(document.querySelector(`.js-test-product-name-${productId1}`).innerText)
      .toContain(productName1)

    expect(document.querySelector(`.js-test-product-name-${productId2}`).innerText)
      .toContain(productName2)
    
    expect(document.querySelector(`.js-product-price-test-${productId1}`).innerText)
      .toContain(product1Price)
    expect(document.querySelector(`.js-product-price-test-${productId2}`).innerText)
      .toContain(product2Price)
  });


  
  

  it('removes a product', () => {
    console.log('test 2 orderSummaryTest');

    expect(document.querySelectorAll('.js-cart-item-container').length)
      .toEqual(2);
      

    document.querySelector(`.js-delete-link-${productId1}`).click();
    
    expect(document.querySelectorAll('.js-cart-item-container').length)
      .toEqual(1);
    
    expect(document.querySelector(`.js-cart-item-container-${productId1}`))
      .toEqual(null);
    
    expect(document.querySelector(`.js-cart-item-container-${productId2}`))
      .not.toEqual(null);
    
    expect(cart.length).toEqual(1);
    expect(cart[0].productId).toEqual(productId2);

  }) */
  
  it('tests delivery option', () => {
    console.log('test 3 orderSummaryTest')
    console.log(cart)
    let productId
    document.querySelector(`.js-test-deliveryoption-${productId1}-3`).click()
    console.log(cart[0].deliveryOptionId)
    
    console.log(document.querySelector(`.js-test-deliveryoption-input-${productId1}-3`))
    expect(document.querySelector(`.js-test-deliveryoption-input-${productId1}-3`)
    .checked).toEqual(true);
    
  })
  
});

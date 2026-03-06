import { addToCart, cart, loadFromStorage, removeFromCart} from "../../data/cart.js";

describe('test suite: addToCart', () => {

  const productId1 = 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6';
  const productId2 = '15b6fc6f-327a-4ec4-896f-486349e85a3d';

  beforeEach(() => {
    spyOn(localStorage, 'setItem');
  });
  afterEach(() => {
   /*  cart.length = 0 */
  })

  it('adds an existing product to the cart', () => {
    console.log('TEST 1 cartTest')
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    });
  
    loadFromStorage();

    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(2);
    expect(cart[0].deliveryOptionId).toEqual('1');

    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify(cart))
    console.log(cart);
  });

  it('adds a new product to the cart', () => {
    console.log('TEST 2 cartTest')
    //initializes the test values like methods
    
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([]);
    });
    

    //runs the test
    
    loadFromStorage();
    addToCart('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    
    expect(cart.length).toEqual(1);
    expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    expect(cart[0].productId).toEqual('e43638ce-6aa0-4b85-b27f-e1d07eb678c6');
    expect(cart[0].quantity).toEqual(1);
    expect(cart[0].deliveryOptionId).toEqual('1');
    
    expect(localStorage.getItem).toHaveBeenCalledWith('cart');
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify(cart));
    
    console.log(cart);
  });


      
  it('tests removeFromCart()', () => {
    console.log('TEST 3 cartTest')
    
    spyOn(localStorage, 'getItem').and.callFake(() => {
      return JSON.stringify([{
        productId: 'e43638ce-6aa0-4b85-b27f-e1d07eb678c6',
        quantity: 1,
        deliveryOptionId: '1'
      }]);
    })
   
    loadFromStorage();
    removeFromCart(productId1)
    removeFromCart(productId2)

    
    expect(cart.length).toEqual(0);
    expect(localStorage.setItem).toHaveBeenCalledTimes(2);
    expect(localStorage.setItem).toHaveBeenCalledWith('cart', JSON.stringify(cart));
    expect(localStorage.getItem).toHaveBeenCalledWith('cart');
    expect(localStorage.getItem).toHaveBeenCalledTimes(1);
    console.log(cart);
  });
}); 

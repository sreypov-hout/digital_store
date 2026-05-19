

import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const CartItem = ({ item, onQuantityChange, onRemove }) => {
  return (
    <div className="row mb-3 align-items-center border-bottom pb-2">
      <div className="col-md-2">
        <img src={item.image} alt={item.name} className="img-fluid" />
      </div>
      <div className="col-md-6">
        <h6 className="mb-0">{item.name}</h6>
        <small className="text-muted">{item.id}</small>
      </div>
      <div className="col-md-2 d-flex align-items-center">
        <button className="btn btn-sm btn-outline-secondary me-2" onClick={() => onQuantityChange(item.id, -1)}>-</button>
        <span>{item.quantity}</span>
        <button className="btn btn-sm btn-outline-secondary ms-2" onClick={() => onQuantityChange(item.id, 1)}>+</button>
      </div>
      <div className="col-md-2 text-end">
        <span>${item.price}</span>
        <button className="btn btn-sm btn-outline-danger ms-2" onClick={() => onRemove(item.id)}>X</button>
      </div>
    </div>
  );
};

const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState([
    { id: '#25139526913984',
      name: 'Apple iPhone 14 Pro Max 128Gb Deep Purple',
      price: 1399, quantity: 1,
      image: './assets/image/catalogs/gray.png' },

    // { id: '#53459358345',
    //   name: 'AirPods Max Silver',
    //   price: 549, quantity: 1,
    //   image: './assets/image/catalogs/gray.png' },

    // { id: '#63632324',
    //   name: 'Apple Watch Series 9 GPS 41mm Starlight Aluminium',
    //   price: 399, quantity: 1,
    //   image: './assets/image/catalogs/gray.png' },
  ]);

  const handleQuantityChange = (itemId, change) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, quantity: Math.max(0, item.quantity + change) } : item
      )
    );
  };

  const handleRemoveItem = (itemId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== itemId));
  };

  const calculateSubtotal = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const subtotal = calculateSubtotal();
  const tax = Math.round(subtotal * 0.01); // Example 5% tax
  const shipping = 5;
  const total = subtotal + tax + shipping;

  return (
    <div style={{width:"1000px"}} className="container mt-5">
      <div className="row">
        <div className="col-md-8">
          <h2>Shopping Cart</h2>
          {cartItems.map(item => (
            <CartItem key={item.id} item={item} onQuantityChange={handleQuantityChange} onRemove={handleRemoveItem} />
          ))}
        </div>
        <div className="col-md-4">
          <div className="border p-3">
            <h3>Order Summary</h3>
            <div className="mb-3">
              <label htmlFor="discountCode" className="form-label">Discount code / Promo code</label>
              <input type="text" className="form-control" id="discountCode" placeholder='Code' />
            </div>
            <div className="mb-3">
              <label htmlFor="bonusCard" className="form-label">Your bonus card number</label>
              <div className="input-group">
                <input type="text" className="form-control" id="bonusCard" placeholder='Enter Card Number'/>
                {/* <button className=" position-relative w-25" type="button">Apply</button> */}
              </div>
            </div>
            <hr />
            <p>Subtotal: ${subtotal}</p>
            <p>Estimated Tax: ${tax}</p>
            <p>Estimated shipping & Handling: ${shipping}</p>
            <hr />
            <h5>Total: ${total}</h5>
            <Link to='/payment' className='text-decoration-none'>
            <button className="btn btn-dark w-100 d-flex align-items-center">Checkout</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;

import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { width } from '@fortawesome/free-regular-svg-icons/faAddressBook';

const CartItem = ({ item }) => (
    <div className="d-flex align-items-center mb-3">
        <img src={item.image} alt={item.name} className="img-fluid me-3" style={{ width: '50px' }} />
        <div>
            <p className="mb-0">{item.name}</p>
            <small className="text-muted">{item.id}</small>
        </div>
        <span className="ms-auto">${item.price}</span>
    </div>
);

const PaymentSummary = ({ cartItems, subtotal, tax, shipping, total, onBack }) => (
    <div style={{width:"1000px"}} className="container mt-5">
        <div className="row">
            <div className="col-6">
                <h3>Summary</h3>
                {cartItems.map(item => <CartItem key={item.id} item={item} />)}
                <p>Address: 1131 Dusty Townline, Jacksonville, TX 40322</p>
                <p>Shipment method: Free</p>
                <hr />
                <p>Subtotal: ${subtotal}</p>
                <p>Estimated Tax: ${tax}</p>
                <p>Estimated shipping & Handling: ${shipping}</p>
                <hr />
                <h4>Total: ${total}</h4>
            </div>
            <div className="ps-5 col-6">
                <h3>Payment</h3>
                <ul className="nav nav-tabs mb-3 ">
                    <li className="nav-item">
                        <a className="nav-link text-dark active" data-bs-toggle="tab" href="#creditCard">Credit Card</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link text-dark" data-bs-toggle="tab" href="#paypal">PayPal</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link text-dark" data-bs-toggle="tab" href="#paypalCredit">PayPal Credit</a>
                    </li>
                </ul>
                <div className="tab-content">
                    <div className="tab-pane fade show active" id="creditCard">
                        {/* Credit Card Form */}
                        <div className='rounded-3 p-3 '>
                        <div className='d-flex justify-content-between'>
                            <img style={{width:"300px"}} src="./assets/image/Credit Card.png" alt="" />
                        </div>
                        </div>
                        <div className="mb-3">
                            {/* <label htmlFor="cardholderName" className="form-label">Cardholder Name</label> */}
                            <input type="text" className="form-control" id="cardholderName" placeholder='Cardholder Name' />
                        </div>
                        <div className="mb-3">
                            {/* <label htmlFor="cardNumber" className="form-label">Card Number</label> */}
                            <input type="text" className="form-control" id="cardNumber" placeholder='Card Number'/>
                        </div>
                        <div className="row mb-3">
                            <div className="col-md-6">
                                {/* <label htmlFor="expDate" className="form-label">Exp Date</label> */}
                                <input type="text" className="form-control" id="expDate"  placeholder='Exp Date' />
                            </div>
                            <div className="col-md-6">
                                {/* <label htmlFor="cvv" className="form-label">CVV</label> */}
                                <input type="text" className="form-control" id="cvv" placeholder='CVV' />
                            </div>
                        </div>
                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" id="sameAddress" />
                            <label className="form-check-label" htmlFor="sameAddress">Same as billing address</label>
                        </div>
                        <div className='d-flex justify-content-between'>
                        <button style={{width:"180px", height:"50px"}} className="btn btn-outline-dark d-flex align-items-center" onClick={onBack}>Back</button>
                        <button style={{width:"180px", height:"50px"}} className="btn btn-dark mb-5 d-flex align-items-center" type="button">Pay</button>
                        </div>
                    </div>
                    <div className="tab-pane fade" id="paypal">
                    <div className=''>
                        <div  className=''>
                            <img style={{width:"350px"}}  src="https://5.imimg.com/data5/SELLER/Default/2021/5/VI/WC/VB/71559073/paypal-prepaid-mastercard-500x500.jpg" alt="" />
                        </div>
                        </div>
                        <div className="mb-3">
                            {/* <label htmlFor="cardholderName" className="form-label">Cardholder Name</label> */}
                            <input type="text" className="form-control" id="cardholderName" placeholder='Cardholder Name' />
                        </div>
                        <div className="mb-3">
                            {/* <label htmlFor="cardNumber" className="form-label">Card Number</label> */}
                            <input type="text" className="form-control" id="cardNumber" placeholder='Card Number'/>
                        </div>
                        <div className="row mb-3">
                            <div className="col-md-6">
                                {/* <label htmlFor="expDate" className="form-label">Exp Date</label> */}
                                <input type="text" className="form-control" id="expDate"  placeholder='Exp Date' />
                            </div>
                            <div className="col-md-6">
                                {/* <label htmlFor="cvv" className="form-label">CVV</label> */}
                                <input type="text" className="form-control" id="cvv" placeholder='CVV' />
                            </div>
                        </div>
                        <div className="mb-3 form-check">
                            <input type="checkbox" className="form-check-input" id="sameAddress" />
                            <label className="form-check-label" htmlFor="sameAddress">Same as billing address</label>
                        </div>
                        <div className='d-flex justify-content-between'>
                        <button style={{width:"180px", height:"50px"}} className="btn btn-outline-dark d-flex align-items-center" onClick={onBack}>Back</button>
                        <button style={{width:"180px", height:"50px"}} className="btn btn-dark mb-5 d-flex align-items-center" type="button">Pay</button>
                        </div>
                        <img style={{width:"250px"}} src="https://icons.iconarchive.com/icons/designbolts/credit-card-payment/256/Paypal-icon.png" className='pb-4' alt="" />
                        {/* <img style={{width:"400px"}} src="https://t4.ftcdn.net/jpg/04/73/84/61/360_F_473846184_0k637f6855ZJqaulKqAmgJTEVGVibR1P.jpg" alt="" /> */}
                    </div>
                    <div className="tab-pane fade" id="paypalCredit">
                        <img style={{width:"400px"}}  src="https://www.nicepng.com/png/detail/395-3955693_paypal-payment-method-logo.png" alt="" />
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ShoppingCart = () => {
    const [cartItems, setCartItems] = useState([
        { id: '#25139526913984', name: 'Apple iPhone 14 Pro Max 128Gb', price: 1399, image: './assets/image/catalogs/gray.png' },
        // { id: '#53459358345', name: 'AirPods Max Silver', price: 549, image: './assets/image/catalogs/gray.png' },
        // { id: '#63632324', name: 'Apple Watch Series 9', price: 399, image: './assets/image/catalogs/gray.png' },
    ]);
    const [showPayment, setShowPayment] = useState(false);

    const calculateSubtotal = () => cartItems.reduce((sum, item) => sum + item.price, 0);
    const subtotal = calculateSubtotal();
    const tax = Math.round(subtotal * 0.01);
    const shipping = 5;
    const total = subtotal + tax + shipping;

    const handleCheckout = () => {
        setShowPayment(true);
    };

    const handleBackToCart = () => {
        setShowPayment(false);
    };

    if (showPayment) {
        return (
            <PaymentSummary
                cartItems={cartItems}
                subtotal={subtotal}
                tax={tax}
                shipping={shipping}
                total={total}
                onBack={handleBackToCart}
            />
        );
    }

    return (
        <div style={{ width: "1000px" }} className="container mt-5">
            <div className="row">
                <div className="col-md-8">
                    <h2>Shopping Cart</h2>
                    {cartItems.map(item => <CartItem key={item.id} item={item} />)}
                </div>
                <div className="col-md-4 mb-5 ">
                    <div className="border p-3 rounded rounded-3">
                        <h3>Order Summary</h3>
                        {/* ... (Order summary details) */}
                        <hr />
                        <p>Subtotal: ${subtotal}</p>
                        <p>Estimated Tax: ${tax}</p>
                        <p>Estimated shipping & Handling: ${shipping}</p>
                        <hr />
                        <h5>Total: ${total}</h5>
                        <button className="btn btn-dark w-100" onClick={handleCheckout}>Payment</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShoppingCart;
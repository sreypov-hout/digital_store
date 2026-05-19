import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook, faFacebookF, faTwitter, faSquareTwitter, faInstagram, faSquareInstagram, faTiktok, faYoutube, faTelegram} from '@fortawesome/free-brands-svg-icons';

const FooterPage = () => {
    return (
        <div style={{ height: "380px", fontFamily: "poppins, san sarif", fontSize: "13px" }} className='contener-fluid bg-black d-flex align-items-center justify-content-center'>
            <div style={{ width: "990px" }} className='row'>
                <div className='col-5 text-white'>
                    <img style={{ width: "130px", height: "40px" }} src="/assets/Icon/Logo white.png" alt="" />
                    <p style={{ color: "lightgrey" }} className='pt-4'>We are a residential interior design firm located in Portland. Our boutique-studio offers more than</p>
                    <div  className='d-flex justify-content-between fs-5 w-50 mb-4'>
                        <a href=""><FontAwesomeIcon style={{color:"lightgrey"}} icon={faFacebookF} /></a>
                        <a href=""><FontAwesomeIcon style={{color:"lightgrey"}} icon={faTiktok} /></a>
                        <a href=""><FontAwesomeIcon style={{color:"lightgrey"}} icon={faTwitter} /></a>
                        <a href=""><FontAwesomeIcon style={{color:"lightgrey"}} icon={faInstagram} /></a>
                        <a href=""><FontAwesomeIcon style={{color:"lightgrey"}} icon={faYoutube} /></a>
                        <a href=""><FontAwesomeIcon style={{color:"lightgrey"}} icon={faTelegram} /></a>
                   </div>
                   <h6>Contact Us</h6>
                   <a style={{color:"lightgrey"}} href="">Info@Cyber.com</a>
                </div>
                <div className='col-4 ps-5 text-white '>
                    <h6>Services</h6>
                    <div style={{color: "lightgrey" }} className='pt-3'>
                        <p>Bonus program</p>
                        <p>Gift cards</p>
                        <p>Credit and payments</p>
                        <p>Service contracts</p>
                        <p>Non-cash account</p>
                        <p>Payment</p>
                    </div>
                </div>
                <div className='col-3 text-white'>
                    <h6>Assistance to the buyer</h6>
                    <div style={{ color: "lightgrey" }} className='pt-3'>
                        <p>Find an order</p>
                        <p>Terms of delivery</p>
                        <p>Exchange and return of goods</p>
                        <p>Guarantee</p>
                        <p>Frequently asked questions</p>
                        <p>Terms of use of the site</p>
                    </div>
                </div>
            </div>
        </div>


    );
};

export default FooterPage;
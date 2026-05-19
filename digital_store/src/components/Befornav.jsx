import React from 'react';
import { Link } from 'react-router-dom';

const Beforenav = () => {
    return (
        <div style={{height:"570px"}} className='container-fluid d-flex align-items-center justify-content-between p-0 mt-4'>
            <div style={{ fontFamily:"Poppins, sans-serif"}} className=' w-100 row d-flex justify-content-between m-0'>
        
                <div style={{width:"343.7px", height:"545px"}} class="col-3 card border border-0 rounded-0 d-flex align-items-center ">
                    <img style={{width:"340px", height:"350px"}} src="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/ultra-case-unselect-gallery-1-202409_FMT_WHH?wid=752&hei=720&fmt=p-jpg&qlt=80&.v=1723905852634" alt="..." />
                    <div class="card-body  p-3">
                        <h3 style={{height:"25px"}} class="card-title pb-5">Popular Products</h3>
                        <p style={{height:"60px", fontSize:"13px", color:"GrayText"}} class="card-text ">With Apple Trade In, just give us your eligible Apple Watch and get credit for a new one. It’s good for you and the planet.</p>
                        <Link to='/detail' class="btn btn-outline-dark px-5 py-2">Shop Now</Link>
                    </div>
                </div>
                <div style={{width:"343.7px", height:"545px"}} class="col-3 card bg-secondary-subtle border border-0 rounded-0 d-flex align-items-center">
                    <img style={{width:"340px", height:"350px"}} src="https://cdn.vox-cdn.com/thumbor/NwbjtmXeVr5t-zCVW5d4XXoxx_A=/0x0:2040x1360/1400x1400/filters:focal(1020x680:1021x681)/cdn.vox-cdn.com/uploads/chorus_asset/file/22524098/vpavic_210512_4592_0174.jpg" alt="..." />
                    <div class="card-body  p-3">
                        <h3 style={{height:"25px"}} class="card-title pb-5">Ipad Pro</h3>
                        <p style={{height:"60px", fontSize:"13px", color:"GrayText"}} class="card-text">iPad combines a magnificent 10.2-inch Retina display, incredible performance, multitasking and ease of use.</p>
                        <Link to='/detail' class="btn btn-outline-dark px-5 py-2">Shop Now</Link>
                    </div>
                </div>
                <div style={{width:"343.7px", height:"545px"}} class="col-3 card bg-dark-subtle border border-0 rounded-0 d-flex align-items-center">
                    <img style={{width:"340px", height:"350px"}} src="/assets/image/samsung.png" alt="..." />
                    {/* <img style={{width:"340px", height:"350px"}} src="https://www.att.com/scmsassets/global/devices/phones/samsung/samsung-galaxy-s24-ultra/carousel/titanium-black-1.png" alt="..." /> */}
                    <div class="card-body  p-3">
                        <h3 style={{height:"25px"}} class="card-title pb-5">Samsung Ultra</h3>
                        <p style={{height:"60px", fontSize:"13px", color:"GrayText"}} class="card-text">The Galaxy S25 Ultra is rumored to come in Titanium Black, Titanium Blue, Titanium Silver, and Titanium Gray colors.</p>
                        <Link to='/detail' class="btn btn-outline-dark px-5 py-2">Shop Now</Link>
                    </div>
                </div>
                <div style={{width:"343.7px", height:"545px"}} class="col-3 card bg-dark border border-0 rounded-0 d-flex align-items-center">
                    <img style={{width:"340px", height:"350px"}} src="/assets/image/macbook.png" alt="..." />
                    {/* <img style={{width:"340px", height:"350px"}} src="https://img.olx.com.br/thumbs500x360/40/409455200439967.jpg" alt="..." /> */}
                    <div class="card-body p-3">
                        <h3 style={{height:"25px"}} class="card-title pb-5 text-white">Macbook Pro</h3>
                        <p style={{height:"60px", fontSize:"13px", color:"whitesmoke"}} class="card-text">MacBook Pro has the longest battery life ever in a Mac up to 24 hours and supports fast charge.</p>
                        <Link to='/detail'class="btn btn-outline-light px-5 py-2">Shop Now</Link>
                    </div>
                </div>
              
            </div>
        </div>
    );
};

export default Beforenav;
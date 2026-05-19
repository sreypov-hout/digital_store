import React from 'react';
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleDown, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import '../assets/style/detailpage.css';
import Related from '../components/Related';
import { Link } from 'react-router-dom';



const DetailPage = () => {

    const colors = [
        { name: "Gray", price: 0, hex: "#d3cfe3" },
        { name: "Black", price: 0, hex: "#000000" },
        { name: "White", price: 0, hex: "#f7f6f2" },
        { name: "Red", price: 0, hex: "#d32f2f" },
        { name: "Gold", price: 0, hex: "gold" },
        { name: "Pink", price: 0, hex: "pink" },
    ];

    const [selectedColor, setSelectedColor] = useState(colors[1]);

    const ListdetailPhone = [
        {
            id: 1,
            image: "./assets/image/iphone 14 pro max.png",
            front: "./assets/image/front.png",
            back: "./assets/image/back.png",
            next: "./assets/image/next to.png"
        },

        // {
        //     id: 1,
        //     image: "https://assets.swappie.com/cdn-cgi/image/width=600,height=600,fit=contain,format=auto/swappie-iphone-15-pro-max-blue-titanium.png?v=63198538",
        //     front: "https://assets.swappie.com/cdn-cgi/image/width=600,height=600,fit=contain,format=auto/unpack_dynamic_island_usbc.png?v=63198538?v=63198538",
        //     back: "https://assets.swappie.com/cdn-cgi/image/width=600,height=600,fit=contain,format=auto/swappie-iphone-15-pro-max-blue-titanium-back.png?v=63198538",
        //     next: "https://assets.swappie.com/cdn-cgi/image/width=600,height=600,fit=contain,format=auto/swappie-iphone-15-pro-max-blue-titanium-front.png?v=63198538"
        // },

    ]

    const ListDetailPic = ListdetailPhone.map((each) => <>
        <div style={{ height: "400px" }} className='col-3  d-flex flex-column pt-4 mt-5 align-items-center justify-content-between'>
            <a href=""><img style={{ width: "60px", }} src={each.image} alt="" /></a>
            <a href=""><img style={{ width: "40px", }} src={each.front} alt="" /></a>
            <a href=""><img style={{ width: "40px", }} src={each.back} alt="" /></a>
            <a href=""><img style={{ width: "30px", }} src={each.next} alt="" /></a>
        </div>
        <div className='col-9 mt-5 d-flex align-items-center justify-content-center'>
            <img style={{ width: "340px", height: "" }} src="./assets/image/iphone 14 pro max.png" alt="" />
        </div>
    </>

    )

    const [isExpanded, setIsExpanded] = useState(false);

    const text = "The IPhone 14 Pro Max is Apple's flagship smartphone, combining cutting-edge technology and sleek design. Launched in September 2022, it features a stunning 6.7-inch Super Retina XDR OLED display with ProMotion technology, offering an adaptive 120Hz refresh rate for smooth scrolling and responsiveness. Powered by the A16 Bionic chip, it ensures lightning-fast performance, efficient power usage, and advanced AI capabilities. The iPhone 14 Pro Max introduces an upgraded 48 MP primary camera, delivering remarkable image quality with improved low-light performance and new photographic features like ProRAW. With its powerful 5G connectivity, long battery life, and enhanced camera system, including a 3x optical.";

    // Toggle expanded state
    const toggleText = () => {
        setIsExpanded((prev) => !prev);
    };

    return (
        <>
            <div style={{ height: "950px" }} className='container section1 p-0'>
                <div className='d-flex pt-5'>
                    <Link to='/home' className='text-decoration-none text-dark'><a className='nav-link' href="">Home</a></Link>
                    <FontAwesomeIcon className='text-dark px-3 pt-1' icon={faAngleRight} />
                    <Link to='/catalog'className='text-decoration-none text-dark'><a className='nav-link' href="">Catalog</a></Link>
                    <FontAwesomeIcon className='text-dark px-3 pt-1' icon={faAngleRight} />
                    <a className='nav-link' href="">SmartPhones</a>
                    <FontAwesomeIcon className='text-dark px-3 pt-1' icon={faAngleRight} />
                    <a className='nav-link' href="">Apple</a>
                    <FontAwesomeIcon className='text-dark px-3 pt-1' icon={faAngleRight} />
                    <a className='nav-link' href="">Iphone 14 pro Max</a>
                </div>
                <div className='row d-flex d-block m-0 mt-5 pt-5'>
                    <div className='col-6'>
                        <div className='row'>
                            {ListDetailPic}
                        </div>
                    </div>

                    {/* Apple iphone 14 pro Max */}
                    <div className='col-6 ps-4 p-0'>
                        <h2>Apple iphone 14 pro Max</h2>
                        <div className='w-50 d-flex justify-content-between py-2'>
                            <h4>$ 1399</h4>
                            <h5 className='text-secondary text-decoration-line-through pe-5'>$ 1499</h5>
                        </div>
                        <div className='d-flex'>
                            {/* <p>Select Color: </p> */}
                            <div style={{ fontFamily: "Arial, sans-serif" }}>
                                <h5>
                                    Colour: <span style={{ color: selectedColor.hex }}>{selectedColor.name}</span>
                                </h5>
                                <div style={{ display: "flex", gap: "10px" }}>
                                    {colors.map((color) => (
                                        <div
                                            key={color.name}
                                            onClick={() => setSelectedColor(color)}
                                            style={{
                                                width: "30px",
                                                height: "30px",
                                                borderRadius: "50%",
                                                backgroundColor: color.hex,
                                                border:
                                                    selectedColor.name === color.name ? "2px solid blue" : "1px solid gray",
                                                cursor: "pointer",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            {selectedColor.name === color.name && <span>✔</span>}
                                        </div>
                                    ))}
                                </div>
                                <div style={{ marginTop: "10px" }}>
                                    <p>Price Adjustment: ${selectedColor.price}</p>
                                </div>
                            </div>

                        </div>
                        <div style={{ width: "380px" }} className='d-flex justify-content-between'>
                            <a href='#' style={{ width: "85px", height: "45px", fontSize: "14px", "--bs-focus-ring-color": "rgba(0, 0, 0, 0.5)", "--bs-focus-ring-width": "1px" }} type="button" class=" border rounded-2 focus-ring text-decoration-none d-flex align-items-center justify-content-center bg-light text-secondary" disabled>128GB</a>
                            <a href='#' style={{ width: "85px", height: "45px", fontSize: "14px", "--bs-focus-ring-color": "rgba(0, 0, 0, 0.5)", "--bs-focus-ring-width": "1px" }} type="button" class=" border rounded-2 focus-ring text-decoration-none d-flex align-items-center justify-content-center bg-light text-secondary" disabled>256GB</a>
                            <a href='#' style={{ width: "85px", height: "45px", fontSize: "14px", "--bs-focus-ring-color": "rgba(0, 0, 0, 0.5)", "--bs-focus-ring-width": "1px" }} type="button" class=" border rounded-2 focus-ring text-decoration-none d-flex align-items-center justify-content-center bg-light text-secondary" disabled>512GB</a>
                            <a href='#' style={{ width: "85px", height: "45px", fontSize: "14px", "--bs-focus-ring-color": "rgba(0, 0, 0, 0.5)", "--bs-focus-ring-width": "1px" }} type="button" class=" border rounded-2 focus-ring text-decoration-none d-flex align-items-center justify-content-center bg-light text-secondary" disabled>1TB</a>
                        </div>

                        {/* speed phone section */}
                        <div className='row mt-4'>
                            <div style={{ width: "500px" }} className='col-4 d-flex justify-content-between '>
                                <a href="#" style={{ width: "150px", height: "55px", fontSize: "12px", backgroundColor: "whitesmoke" }} type="button" class="p-0 d-flex align-items-center justify-content-start border rounded-2 text-decoration-none text-secondary " disabled>
                                    <img style={{ width: "30px" }} className='ms-1' src="../assets/Icon/speed/Screensize.png" alt="" />
                                    <div className='m-1'>
                                        <p className=' m-0'>Screen size</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>6.7"</p>
                                    </div>
                                </a>
                                <a href="#" style={{ width: "150px", height: "55px", fontSize: "12px", backgroundColor: "whitesmoke" }} type="button" class="p-0 d-flex align-items-center justify-content-start border rounded-2 text-decoration-none text-secondary " disabled>
                                    <img style={{ width: "30px" }} className='ms-1' src="../assets/Icon/speed/cpu.png" alt="" />
                                    <div className='m-1'>
                                        <p className=' m-0'>CPU</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>Apple A16 Bionic</p>
                                    </div>
                                </a>
                                <a href="#" style={{ width: "150px", height: "55px", fontSize: "12px", backgroundColor: "whitesmoke" }} type="button" class="p-0 d-flex align-items-center justify-content-start border rounded-2 text-decoration-none text-secondary " disabled>
                                    <img style={{ width: "30px" }} className='ms-1' src="../assets/Icon/speed/Number of Cores.png" alt="" />
                                    <div className='m-1'>
                                        <p className=' m-0'>Number of Cores</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>6</p>
                                    </div>
                                </a>
                            </div>
                        </div>
                        <div className='row mt-2'>
                            <div style={{ width: "500px" }} className='col-4 d-flex justify-content-between '>
                                <a href="#" style={{ width: "150px", height: "55px", fontSize: "12px", backgroundColor: "whitesmoke" }} type="button" class="p-0 d-flex align-items-center justify-content-start border rounded-2 text-decoration-none text-secondary " disabled>
                                    <img style={{ width: "30px" }} className='ms-1' src="../assets/Icon/speed/Main camera.png" alt="" />
                                    <div className='m-1'>
                                        <p className=' m-0'>Main camera</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>48-12-12MP</p>
                                    </div>
                                </a>
                                <a href="#" style={{ width: "150px", height: "55px", fontSize: "12px", backgroundColor: "whitesmoke" }} type="button" class="p-0 d-flex align-items-center justify-content-start border rounded-2 text-decoration-none text-secondary " disabled>
                                    <img style={{ width: "25px" }} className='ms-1' src="../assets/Icon/speed/front camera.png" alt="" />
                                    <div className='ms-2'>
                                        <p className=' m-0'>Front camera</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>12 MP</p>
                                    </div>
                                </a>
                                <a href="#" style={{ width: "150px", height: "55px", fontSize: "12px", backgroundColor: "whitesmoke" }} type="button" class="p-0 d-flex align-items-center justify-content-start border rounded-2 text-decoration-none text-secondary " disabled>
                                    <img style={{ width: "17px" }} className='ms-2' src="../assets/Icon/speed/Battery.png" alt="" />
                                    <div className='ms-3'>
                                        <p className=' m-0'>Battery Capacity</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>4323 mAh</p>
                                    </div>
                                </a>
                            </div>
                        </div>

                        {/* details about phones */}
                        <div style={{ width: "500px", fontSize: "13px", marginTop: "30px" }}>
                            {/* Display partial or full text based on isExpanded */}
                            <p>
                                {isExpanded ? text : `${text.substring(0, 200)}...`}
                            </p>
                            <button style={{
                                width: "100px", height: "40px", fontSize: "13px", display: "flex", alignItems: "center"
                            }} onClick={toggleText}>
                                {isExpanded ? "Read less" : "Read more"}
                            </button>
                        </div>
                        {/* add to card section */}
                        <div style={{ fontSize: "14px" }} className='d-flex justify-content-between mt-4'>
                            <button style={{ width: "225px", height: "50px" }} className="btn btn-dark" type="button">Add to Favorite</button>
                            <Link to='/cart'><button style={{ width: "225px", height: "50px" }} className="btn btn-dark " type="button" >Add to Card</button></Link>
                        </div>

                        {/* delivery section */}
                        <div style={{ height: "60px" }} className='mt-4 d-flex justify-content-between'>
                            <div>
                                <p href="#" style={{ width: "150px", height: "55px", fontSize: "12px" }} class="p-0 d-flex align-items-center justify-content-start text-decoration-none text-secondary ">
                                    <div style={{ width: "50px", height: "50px", backgroundColor: "whitesmoke" }} className='border border-1 rounded-3 d-flex align-items-center justify-content-center p-0 m-0'>
                                        <img style={{ width: "30px" }} src="../assets/Icon/detail/delivery.png" alt="" />
                                    </div>
                                    <div className='ms-2'>
                                        <p className=' m-0'>Free Delivery</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>1-2Days</p>
                                    </div>
                                </p>
                            </div>
                            <div>
                                <p href="#" style={{ width: "150px", height: "55px", fontSize: "12px" }} class="p-0 d-flex align-items-center justify-content-start text-decoration-none text-secondary ">
                                    <div style={{ width: "50px", height: "50px", backgroundColor: "whitesmoke" }} className='border border-1 rounded-3 d-flex align-items-center justify-content-center p-0 m-0'>
                                        <img style={{ width: "20px" }} src="../assets/Icon/detail/stock.png" alt="" />
                                    </div>
                                    <div className='ms-2'>
                                        <p className=' m-0'>In Stock </p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>Today</p>
                                    </div>
                                </p>
                            </div>
                            <div>
                                <p href="#" style={{ width: "150px", height: "55px", fontSize: "12px" }} class="p-0 d-flex align-items-center justify-content-start text-decoration-none text-secondary ">
                                    <div style={{ width: "50px", height: "50px", backgroundColor: "whitesmoke" }} className='border border-1 rounded-3 d-flex align-items-center justify-content-center p-0 m-0'>
                                        <img style={{ width: "25px" }} src="../assets/Icon/detail/Guaranteed.png" alt="" />
                                    </div>
                                    <div className='ms-2'>
                                        <p className=' m-0'>Guaranteed</p>
                                        <p className=' m-0 text-dark d-flex align-items-start'>1 year</p>
                                    </div>
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div style={{ width: "980px" }} className='container '>
                <h4>Detail</h4>
                <p className='my-4'>Just as a book is judged by its cover, the first thing you notice when you pick up a modern smartphone is the display. Nothing surprising, because advanced technologies allow you to practically level the display frames and cutouts for the front camera and speaker, leaving no room for bold design solutions. And how good that in such realities Apple everything is fine with displays. Both critics and mass consumers always praise the quality of the picture provided by the products of the Californian brand. And last year's 6.7-inch Retina panels, which had ProMotion, caused real admiration for many.</p>
                <h5>Screen</h5>
                <div style={{ height: "50px" }} className='d-flex justify-content-between border-bottom pt-3 '>
                    <p>Screen Diagonal</p>
                    <p>6.7"</p>
                </div>
                <div style={{ height: "50px" }} className='d-flex justify-content-between border-bottom pt-4 '>
                    <p>The screen resolution</p>
                    <p>2796x1290</p>
                </div>
                <div style={{ height: "50px" }} className='d-flex justify-content-between border-bottom pt-4 '>
                    <p>The screen refresh rate</p>
                    <p>120 Hz</p>
                </div>
                <div style={{ height: "50px" }} className='d-flex justify-content-between border-bottom pt-4 '>
                    <p>The pixel density</p>
                    <p>460 ppi</p>
                </div>
                <div style={{ height: "50px" }} className='d-flex justify-content-between border-bottom pt-4 '>
                    <p>Screen type</p>
                    <p>OLED</p>
                </div>
                <div className='d-flex justify-content-between border-bottom pt-4 m-0'>
                    <p>Additionally</p>
                    <div className=''>
                        <p className='m-0 text-end'>Dynamic Island</p>
                        <p className='m-0 text-end'>Always-On display</p>
                        <p className='m-0 text-end'>HDR display</p>
                        <p className='m-0 text-end'>True Tone</p>
                        <p className='m-0 text-end'>Wide color (P3)</p>
                    </div>
                </div>
                <h5 className='mt-5'>CPU</h5>
                <div style={{ height: "50px" }} className='d-flex justify-content-between border-bottom pt-3 '>
                    <p>CPU</p>
                    <p>A16 Bionic</p>
                </div>
                <div style={{ height: "50px" }} className='d-flex justify-content-between border-bottom pt-3 '>
                    <p>Number of cores</p>
                    <p>6</p>
                </div>
                <div className='d-flex justify-content-center pt-5 mb-5'>
                    <a href="" className='btn btn-outline-dark px-4 py-2'>View More
                        <FontAwesomeIcon className='text-secondary ps-3' icon={faAngleDown} />
                    </a>
                </div>
            </div>
            <Related />
        </>
    );
};

export default DetailPage;
import React from 'react';
import '../assets/style/side-bar.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleRight, faAngleUp, faMagnifyingGlass, faAngleDown } from '@fortawesome/free-solid-svg-icons';
import Page from '../components/Paginationpage';
import { Link } from 'react-router-dom';
import { useState } from 'react';

const electronicSmartphone = [
    {
        "id": 1,
        "image": "/assets/image/catalogs/gray.png",
        "name": "Apple iPhone 14 Pro 128GB Deep Purple (MQ0G3)",
        "price": "1399"
    },

    {
        "id": 2,
        "image": "/assets/image/catalogs/pink.png",
        "name": "Apple iPhone 13 mini 128GB Pink (MLK23)",
        "price": "850"
    },

    {
        "id": 3,
        "image": "/assets/image/catalogs/gold.png",
        "name": "Apple iPhone 14 Pro 1TB Gold (MQ2V5)",
        "price": "1600"
    },

    {
        "id": 4,
        "image": "/assets/image/catalogs/whitesmock.png",
        "name": "Apple iPhone 14 Pro 256GB Silver (MQ103)",
        "price": "1600"
    },

    {
        "id": 5,
        "image": "/assets/image/catalogs/black.png",
        "name": "Apple iPhone 14 Pro 256GB Space Black (MQ0T3)",
        "price": "1399"
    },

    {
        "id": 6,
        // "image":"https://loop-mobile.fr/cdn/shop/products/iphone12_blue_both_fde7aed3-0a49-47a5-b501-39543410fb7a.jpg?v=1671018874",
        "image": "/assets/image/catalogs/white.png",
        "name": "Apple iPhone 11 128GB White (MQ233)",
        "price": "550"
    },

    {
        "id": 7,
        "image": "/assets/image/catalogs/gray.png",
        "name": "Apple iPhone 14 Pro 128GB Deep Purple (MQ0G3)",
        "price": "1499"
    },

    {
        "id": 8,
        "image": "/assets/image/catalogs/gold.png",
        "name": "Apple iPhone 14 Pro 1TB Gold (MQ2V3)",
        "price": "1500"
    },

    {
        "id": 9,
        "image": "/assets/image/catalogs/pink.png",
        "name": "Apple iPhone 13 mini 1TB Pink (MLK23)",
        "price": "999"
    }

]

const ListSmartPhone = electronicSmartphone.map((each) =>
    <div class=" col-4 card border border-0 rounded-3 d-flex align-items-center justify-content-center bg-secondary-subtle btn btn-hover-custom  border border-0 mb-3" style={{ width: "235px", height: "350px" }}>
        <div className='position-absolute top-0 end-0 pt-3 pe-2'>
            <img style={{ width: "32px", }} src="/assets/Icon/Favorites.png" alt="icon heart" />
        </div>
        <Link to='/detail' className='text-decoration-none text-dark'>
        <div className='h-100'>
            <div className='h-50 '>
                <img style={{ width: "130px" }} src={each.image} class="card-img-top mt-5" alt="Item" />
            </div>
            <div style={{ fontFamily: "poppins, san sarif" }} className='h-25'>
                <p style={{ fontSize: "13px", height: "45%" }} class="card-text text-center mt-4">{each.name}</p>
                <h4 style={{ fontSize: "18px", height: "55%" }}>${each.price}</h4>
            </div>
            <div className='h-25'>
               <a href="#" class="btn btn-dark rounded rounded-3 mt-2 px-5">Buy Now</a>
            </div>
        </div>
        </Link>
    </div>
)

const CatalogPage = () => {

    // State for toggling each dropdown
    const [openDropdown, setOpenDropdown] = useState({
        price: false,
        brand: false,
        memory: false,
        promotion: false,
        diagonal: false,
        screen: false,
        battery: false,
    });

    // Toggle function for each dropdown
    const toggleDropdown = (dropdown) => {
        setOpenDropdown((prevState) => ({
            ...prevState,
            [dropdown]: !prevState[dropdown],
        }));
    };

    return (
        <>
            <div style={{ width: "1000px" }} className='container mt-5'>
                <div style={{ fontFamily: "poppins, san sarif" }} className='d-flex'>
                    <a href='/home' className='nav-link'>Home</a>
                    <FontAwesomeIcon className='text-dark px-3 pt-1' icon={faAngleRight} />
                    <a href="" className='nav-link'>Catalog</a>
                    <FontAwesomeIcon className='text-dark px-3 pt-1' icon={faAngleRight} />
                    <a href="/detail" className='nav-link'>SmartPhones</a>
                </div>
                <div className='d-flex mt-5'>
                    <div className="w-25 pe-4">
                        <div className="side-bar">
                            <ul className="p-0">
                                {/* Price Filter */}
                                <li className="main-li">
                                    <div
                                        className="d-flex justify-content-between border-bottom border-black"
                                        onClick={() => toggleDropdown("price")}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <h6>Price</h6>
                                        <FontAwesomeIcon
                                            className="p-2"
                                            icon={openDropdown.price ? faAngleUp : faAngleDown}
                                        />
                                    </div>
                                    {openDropdown.price && (
                                        <ul className="ul-dropdown p-0">
                                            <li className="li-dropdown">
                                                <div
                                                    style={{ height: "30px" }}
                                                    className="d-flex pt-2 txt justify-content-between text-secondary"
                                                >
                                                    <p>From</p>
                                                    <p>To</p>
                                                </div>
                                                <div className="d-flex justify-content-between">
                                                    <input
                                                        className="rounded rounded-1 border-secondary-subtle"
                                                        style={{ width: "80px", height: "35px" }}
                                                        type="number"
                                                        name="quantity"
                                                        min="1"
                                                        max="100"
                                                    />
                                                    <input
                                                        className="rounded rounded-1 border-secondary-subtle"
                                                        style={{ width: "80px", height: "35px" }}
                                                        type="number"
                                                        name="quantity"
                                                        min="1"
                                                        max="100"
                                                    />
                                                </div>
                                                <input
                                                    style={{ width: "100%" }}
                                                    type="range"
                                                    name="volume"
                                                    min="0"
                                                    max="100"
                                                />
                                            </li>
                                        </ul>
                                    )}
                                </li>

                                {/* Brand Filter */}
                                <li className="main-li mt-3">
                                    <div
                                        className="d-flex justify-content-between border-bottom border-black"
                                        onClick={() => toggleDropdown("brand")}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <h6>Brand</h6>
                                        <FontAwesomeIcon
                                            className="p-2"
                                            icon={openDropdown.brand ? faAngleUp : faAngleDown}
                                        />
                                    </div>
                                    {openDropdown.brand && (
                                        <ul className="ul-dropdown p-0 mt-3">
                                            <li className="li-dropdown mx-2 txt border border-black border-1 bg-body-tertiary rounded-2">
                                                <FontAwesomeIcon className="ms-2" icon={faMagnifyingGlass} />
                                                <input
                                                    style={{ width: "150px", height: "33px" }}
                                                    className="ms-2 bg-transparent border border-0"
                                                    type="text"
                                                    placeholder="Search..."
                                                />
                                            </li>
                                            <li className="mt-2 li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="apple"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="apple">
                                                    <a href="" className="nav-link">
                                                        Apple
                                                    </a>
                                                </label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="samsung"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="samsung">Samsung</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="xiaomi"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="xiaomi">Xiaomi</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="copo"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="copo">Copo</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="oppo"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="oppo">Oppo</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="honor"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="honor">Honor</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="motorola"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="motorola">Motorola</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="nokia"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="nokia">Nokia</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="catalog"
                                                    id="realme"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="realme">Realme</label>
                                            </li>
                                        </ul>
                                    )}
                                </li>

                                {/* Built-in Memory */}
                                <li className="main-li mt-4">
                                    <div
                                        className="d-flex justify-content-between border-bottom border-black"
                                        onClick={() => toggleDropdown("memory")}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <h6>Built-in Memory</h6>
                                        <FontAwesomeIcon
                                            className="p-2"
                                            icon={openDropdown.memory ? faAngleUp : faAngleDown}
                                        />
                                    </div>
                                    {openDropdown.memory && (
                                        <ul className="ul-dropdown p-0 mt-3">
                                            <li className="li-dropdown mx-2 txt border border-black border-1 bg-body-tertiary rounded-2">
                                                <FontAwesomeIcon className="ms-2" icon={faMagnifyingGlass} />
                                                <input
                                                    style={{ width: "150px", height: "33px" }}
                                                    className="ms-2 bg-transparent border border-0"
                                                    type="text"
                                                    placeholder="Search..."
                                                />
                                            </li>
                                            <li className="mt-2 li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="ram"
                                                    id="16"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="16">
                                                    <a href="" className="nav-link">
                                                        16GB
                                                    </a>
                                                </label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="ram"
                                                    id="32"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="32">32GB</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="ram"
                                                    id="64"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="64">64GB</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="ram"
                                                    id="128"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="128">128GB</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="ram"
                                                    id="256"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="256">256GB</label>
                                            </li>
                                            <li className="li-dropdown txt py-1">
                                                <input
                                                    type="radio"
                                                    name="ram"
                                                    id="512"
                                                    className="me-2 btn btn-hover border-0"
                                                />
                                                <label htmlFor="512">512GB</label>
                                            </li>
                                        </ul>
                                    )}
                                </li>

                                {/* Additional Filters (Promotion Class, Screen, Battery, etc.) */}
                                <li className="main-li mt-4">
                                    <div
                                        className="d-flex justify-content-between border-bottom border-black"
                                        onClick={() => toggleDropdown("promotion")}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <h6>Promotion Class</h6>
                                        <FontAwesomeIcon
                                            className="p-2"
                                            icon={openDropdown.promotion ? faAngleUp : faAngleDown}
                                        />
                                    </div>
                                </li>

                                <li className="main-li mt-4">
                                    <div
                                        className="d-flex justify-content-between border-bottom border-black"
                                        onClick={() => toggleDropdown("diagonal")}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <h6>Screen Diagonal</h6>
                                        <FontAwesomeIcon
                                            className="p-2"
                                            icon={openDropdown.diagonal ? faAngleUp : faAngleDown}
                                        />
                                    </div>
                                </li>

                                <li className="main-li mt-4">
                                    <div
                                        className="d-flex justify-content-between border-bottom border-black"
                                        onClick={() => toggleDropdown("screen")}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <h6>Screen Type</h6>
                                        <FontAwesomeIcon
                                            className="p-2"
                                            icon={openDropdown.screen ? faAngleUp : faAngleDown}
                                        />
                                    </div>
                                </li>

                                <li className="main-li mt-4">
                                    <div
                                        className="d-flex justify-content-between border-bottom border-black"
                                        onClick={() => toggleDropdown("battery")}
                                        style={{ cursor: "pointer" }}
                                    >
                                        <h6>Battery Capacity</h6>
                                        <FontAwesomeIcon
                                            className="p-2"
                                            icon={openDropdown.battery ? faAngleUp : faAngleDown}
                                        />
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>


                    <div className='w-75 ms-3 '>
                        <div className='d-flex justify-content-between'>
                            <p className='pt-2'>Selected Product: 59</p>
                            <div style={{ height: "40px" }} className='w-25 d-flex justify-content-between btn btn-outline-secondary'>
                                <p>By Rating</p>
                                <FontAwesomeIcon className='pt-1' icon={faAngleDown} />
                            </div>
                        </div>
                        <div className='row d-flex justify-content-between mt-4'>
                            {ListSmartPhone}
                        </div>
                    </div>
                </div>
            </div>
            <Page />
        </>
    );
};

export default CatalogPage;
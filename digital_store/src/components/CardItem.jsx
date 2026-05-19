import React from "react";
import { Link } from "react-router-dom";
import { useState } from "react";
import "../assets/style/carditem.css";

const product = [
    {
        id: 1,
        image: "/assets/image/Iphone 14 pro.png",
        name: "Apple iPhone 14 Pro Max 128GB Deep Purple ",
        price: "900",
    },

    {
        id: 2,
        image: "/assets/image/camera.png",
        name: "Blackmagic Pocket Cinema Camera 6k",
        price: "2535",
    },

    {
        id: 3,
        image: "/assets/image/apple watch.png",
        name: "Apple Watch Series 9 GPS 41mm Starlight Aluminium",
        price: "399",
    },

    {
        id: 4,
        image: "/assets/image/airpods max.png",
        name: "AirPods Max Silver",
        price: "549",
    },

    {
        id: 5,
        image: "/assets/image/sumsung watch.png",
        name: "Samsung Galaxy Watch6 Classic 47mm Black",
        price: "369",
    },

    {
        id: 6,
        image: "/assets/image/galaxy z phone.png",
        name: "Galaxy Z Fold5 Unlocked | 256GB | Phantom Black",
        price: "1799",
    },

    {
        id: 7,
        image: "/assets/image/galaxy buds.png",
        name: "Galaxy Buds FE Graphite",
        price: "99.99",
    },

    {
        id: 8,
        image: "/assets/image/apple ipad.png",
        name: "Apple iPad 9 10.2  | 64GB Wi-Fi Silver (MK2L3) 2021",
        price: "398",
    },
];

const ListPhone = product.map((each) => (
    <div
        class="shadow__btn col-3 card border border-0 rounded-3 d-flex align-items-center justify-content-center bg-secondary-subtle btn btn-hover-custom  border border-0 mb-3"
        style={{ width: "235px", height: "350px" }}
    >
        <div className="position-absolute top-0 end-0 pt-3 pe-2">
            <img
                style={{ width: "32px" }}
                src="/assets/Icon/Favorites.png"
                alt="icon heart"
            />
        </div>
        <Link to="/detail" className="text-dark text-decoration-none">
            <div className="h-100">
                <div className="h-50 ">
                    <img
                        style={{ width: "130px" }}
                        src={each.image}
                        class="card-img-top mt-5"
                        alt="Item"
                    />
                </div>
                <div style={{ fontFamily: "poppins, san sarif" }} className="h-25">
                    <p
                        style={{ fontSize: "13px", height: "45%" }}
                        class="card-text text-center mt-4"
                    >
                        {each.name}
                    </p>
                    <h4 style={{ fontSize: "18px", height: "55%" }}>${each.price}</h4>
                </div>
                <div  className="">
                    {/* <a class="fancy" href="#">
                        <span class="top-key"></span>
                        <span class="text">Buy Now</span>
                        <span class="bottom-key-1"></span>
                        <span class="bottom-key-2"></span>
                    </a> */}

                    <a href="#" class="btn btn-dark rounded rounded-3 mt-2 px-5">Buy Now</a>
                </div>
            </div>
        </Link>
    </div>
));

const CardItem = () => {
    return (
        <div style={{ width: "990px" }} className="container">
            <Link to="/new">
                <a href="" className="btn btn-btn-dark border focus-ring border-0 mt-5">
                    New Arrival
                </a>
            </Link>
            <Link to="/blog">
                <a href="" className="btn btn-btn-dark border focus-ring border-0 mt-5">
                    Bestseller
                </a>
            </Link>
            <Link to="/feature">
                <a href="" className="btn btn-btn-dark border focus-ring border-0 mt-5">
                    Featured Products
                </a>
            </Link>
            <div className=" row d-flex align-items-center justify-content-between p-0 mt-2">
                {ListPhone}

                {/* <script>
                document.querySelector('.bi-heart').addEventListener('click', function () {
                this.classList.toggle('bi-heart-fill');
                this.classList.toggle('bi-heart');
                this.style.color = this.classList.contains('bi-heart-fill') ? 'red' : 'gray';
                });
            </script> */}
            </div>
        </div>
    );
};

export default CardItem;

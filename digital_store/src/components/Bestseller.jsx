import React from 'react';
import { Link } from 'react-router-dom';
import "../assets/style/carditem.css";

const product = [
    {
        "id": 1,
        "image": "/assets/image/catalogs/pink.png",
        "name": "Apple iPhone 14 Pro Max 128GB Deep Purple (MQ9T3RX/A)",
        "price": "900"
    },

    {
        "id": 2,
        "image": "/assets/image/airpods max.png",
        "name": "AirPods Max Silver",
        "price": "549"
    },

    {
        "id": 3,
        "image": "/assets/image/catalogs/gold.png",
        "name": "Apple iPhone 14 Pro 1TB Gold (MQ2V5)",
        "price": "1800"
    },

    {
        "id": 4,
        "image": "/assets/image/apple watch.png",
        "name": "Apple Watch Series 9 GPS 41mm Starlight Aluminium Case",
        "price": "399"
    },

    

    {
        "id": 5,
        "image": "/assets/image/catalogs/whitesmock.png",
        "name": "Apple iPhone 14 Pro 256GB Silver (MQ103)",
        "price": "1600"
    },

    {
        "id": 6,
        "image": "/assets/image/galaxy z phone.png",
        "name": "Galaxy Z Fold5 Unlocked | 256GB | Phantom Black",
        "price": "1799"
    },

    {
        "id": 7,
        "image": "/assets/image/catalogs/black.png",
        "name": "Apple iPhone 14 Pro 256GB Space Black (MQ0T3)",
        "price": "1399"
    },

    {
        "id": 8,
        "image": "/assets/image/apple ipad.png",
        "name": "Apple iPad 9 10.2  | 64GB Wi-Fi Silver (MK2L3) 2021",
        "price": "398"
    },

]

const ListPhone = product.map((each) =>
    <div class="shadow__btn col-3 card border border-0 rounded-3 d-flex align-items-center justify-content-center bg-secondary-subtle btn btn-hover-custom  border border-0 mb-3" style={{ width: "235px", height: "350px" }}>
        <div className='position-absolute top-0 end-0 pt-3 pe-2'>
            <img style={{ width: "32px", }} src="/assets/Icon/Favorites.png" alt="icon heart" />
        </div>
        <Link to='/detail' className='text-dark text-decoration-none'>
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

const Bestseller = () => {
    return (
        <div style={{ width: "990px" }} className='container'>
            {/* <a href='#' style={{ width: "85px", height: "45px", fontSize: "14px", "--bs-focus-ring-color": "rgba(0, 0, 0, 0.5)", "--bs-focus-ring-width": "1px" }} type="button" class="border-none focus-ring text-decoration-none d-flex align-items-center justify-content-center bg-light text-dark" disabled>128GB</a> */}
            <Link to='/new'><a href='' className='btn btn-btn-dark border focus-ring border-0 mt-5'>New Arrival</a></Link>
            <Link to='/blog'><a href='' className='btn btn-btn-dark border focus-ring border-0 mt-5'>Bestseller</a></Link>
             <Link to='/feature'><a href='' className='btn btn-btn-dark border focus-ring border-0 mt-5'>Featured Products</a></Link>
            <div className=' row d-flex align-items-center justify-content-between p-0 mt-2'>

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

export default Bestseller;
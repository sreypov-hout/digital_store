import React from 'react';
import { Link } from 'react-router-dom';
import "../assets/style/carditem.css";

const DiscountItem = [
    {"id": 1,
     "image": "/assets/image/iphone 14 pro.png",
     "name":"Apple iPhone 14 Pro 512GB Gold (MQ233)",
     "price": "1437"
    },

    {"id": 2,
     "image": "/assets/image/airpods max.png",
     "name":"AirPods Max Silver",
     "price": "549"
    },

    {
        "id": 3,
        "image": "/assets/image/catalogs/whitesmock.png",
        "name": "Apple iPhone 14 Pro 256GB Silver (MQ103)",
        "price": "1600"
    },

    {
        "id": 4,
        "image": "/assets/image/catalogs/black.png",
        "name": "Apple iPhone 14 Pro 256GB Space Black (MQ0T3)",
        "price": "1399"
    },
]

const ListDiscounts = DiscountItem.map((each) =>
    <div class="shadow__btn col-3 card border border-0 rounded-3 d-flex align-items-center justify-content-center bg-secondary-subtle btn btn-hover-custom  border border-0 mb-3" style={{ width: "235px", height: "350px" }}>
                    <div className='position-absolute top-0 end-0 pt-3 pe-2'>
                        <img style={{ width: "32px", }} src="/assets/Icon/Favorites.png" alt="icon heart" />
                    </div>
                    <Link to='/detail' className='text-decoration-none text-dark'>
                    <div className='h-100'>
                        <div className='h-50 '>
                            <img style={{ width: "130px" }} src={each.image} class="card-img-top mt-5" alt="Item" />
                        </div>
                        <div className='h-25'>
                            <p style={{ fontSize: "13px", height: "45%" }} class="card-text text-center mt-4">{each.name}</p>
                            <h4 style={{ fontSize: "18px", height: "55%" }}>${each.price}</h4>
                        </div>
                        <div className='h-25'>
                            <a href="#" class="btn btn-dark mt-2 px-5">Buy Now</a>
                        </div>
                    </div>
                    </Link>
                </div>
)

const Disccount = () => {
    return (
        <div style={{ width: "990px", fontFamily:"poppins, san sarif"}} className='container-fluid mt-5'>
            <h6 className=''>Discounts up to -15%</h6>
            <div className=' row d-flex align-items-center justify-content-between p-0 mt-4'>

                {ListDiscounts}
                
            </div>
        </div>
    );
};

export default Disccount;
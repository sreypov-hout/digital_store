import React from 'react';
import "../assets/style/carditem.css";

const RelatedItem = [
    {
        "id": 1,
        "image": "/assets/image/catalogs/pink.png",
        "name": "Apple iPhone 13 mini 128GB Pink (MLK23)",
        "price": "850"
    },

    {
        "id": 2,
        "image": "/assets/image/airpods max.png",
        "name": "AirPods Max Silver",
        "price": "549"
    },

    {
        "id": 3,
        "image": "/assets/image/apple watch.png",
        "name": "Apple Watch Series 9 GPS 41mm Starlight Aluminium",
        "price": "1437"
    },

    {
        "id": 4,
        "image": "/assets/image/catalogs/gold.png",
        "name": "Apple iPhone 14 Pro 1TB Gold (MQ2V5)",
        "price": "1600"
    }
]

const ListRelated = RelatedItem.map((each) =>
    <div class="shadow__btn col-3 card border border-0 rounded-3 d-flex align-items-center justify-content-center bg-secondary-subtle btn btn-hover-custom  border border-0 mb-3" style={{ width: "235px", height: "350px" }}>
        <div className='position-absolute top-0 end-0 pt-3 pe-2'>
            <img style={{ width: "32px", }} src="/assets/Icon/Favorites.png" alt="icon heart" />
        </div>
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
    </div>
)

const Related = () => {
    return (
        <div style={{ width: "990px", fontFamily: "poppins, san sarif" }} className='container-fluid mt-5'>
            <h6 className=''>Related Products</h6>
            <div className=' row d-flex align-items-center justify-content-between p-0 mt-4'>

                {ListRelated}

            </div>
        </div>
    );
};

export default Related;
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import '../assets/style/category.css';


const categoryIcon = [
    {
        "id": 1,
        "icon": "/assets/Icon/Phones.png",
        "name": "Phone"
    },

    {
        "id": 2,
        "icon": "/assets/Icon/Smart Watches.png",
        "name": "Smart Watches"
    },

    {
        "id": 3,
        "icon": "/assets/Icon/Cameras.png",
        "name": "Cameras"
    },

    {
        "id": 4,
        "icon": "/assets/Icon/headphones.png",
        "name": "Headphones"
    },
    {
        "id": 5,
        "icon": "/assets/Icon/computers.png",
        "name": "Computers"
    },
    {
        "id": 6,
        "icon": "/assets/Icon/Gaming.png",
        "name": "Gaming"
    },

]

const ListIcon = categoryIcon.map((each) =>
    <div class="card custom-hover d-flex align-items-center justify-content-center pt-3 bg-secondary-subtle btn btn-hover-custom border border-0 rounded-4" style={{ width: "140px", height: "110px" }}>
        <Link to='/catalog' className='text-dark text-decoration-none'>
        <img style={{ width: "40px" }} src={each.icon} class="card-img-top " alt="..." />
        <p style={{ fontSize:"15px"}} class="text-center pt-1">{each.name}</p>
        </Link>
    </div>
)

const Category = () => {
    return (
        <>
            <div className='d-flex align-items-center justify-content-center mt-5'>
                <div style={{ width: "990px", fontSize: "22px", fontFamily: "poppins, san sarif" }} className=' d-flex align-items-center justify-content-between'>
                    <p>Browse By Category</p>
                    <div>
                        <FontAwesomeIcon className='p-2 ' icon={faChevronLeft} />
                        <FontAwesomeIcon className='p-2 ' icon={faChevronRight} />
                    </div>
                </div>
            </div>
            <div className='d-flex align-items-center justify-content-center mt-2'>
                <div style={{ width: "990px", fontFamily: "poppins, san sarif"}} className='row d-flex justify-content-between mb-5 '>
                    {ListIcon}
                </div>
            </div>
        </>
    );
};

export default Category;
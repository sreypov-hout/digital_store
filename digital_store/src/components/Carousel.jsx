import React from 'react';

const Carousel = () => {
    return (
        <div >
            <div id="carouselExampleInterval" class="carousel slide w-100 h-50 box carousel-fade mt-1" data-bs-ride="carousel">
                <div className="carousel-inner rounded-bottom">
                    <div className="carousel-item active" data-bs-interval="10000">
                        <img src="https://angkormeas.com/wp-content/uploads/2024/11/iphone-16-pro.webp" className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src="https://angkormeas.com/wp-content/uploads/2024/11/apple-watch-ultra.webp" className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src="https://angkormeas.com/wp-content/uploads/2024/11/macbook-pro-m4.webp" className="d-block w-100" alt="..." />
                    </div>
                    <div className="carousel-item">
                        <img src="https://angkormeas.com/wp-content/uploads/2024/11/ipad-mini-7th.webp" className="d-block w-100" alt="..." />
                    </div>
                </div>

                <button style={{ marginTop: "200px" }} className="carousel-control-prev " type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="prev">
                    <span style={{ marginRight: "150px", width: "12px", }} className="carousel-control-prev-icon" aria-hidden="true"></span>
                    <span className="visually-hidden">Previous</span>
                </button>
                <button style={{ marginTop: "200px" }} className="carousel-control-next" type="button" data-bs-target="#carouselExampleInterval" data-bs-slide="next">
                    <span style={{ marginLeft: "150px", width: "12px" }} className="carousel-control-next-icon " aria-hidden="true"></span>
                    <span className="visually-hidden ">Next</span>
                </button>

            </div>
        </div>
    );
};

export default Carousel;
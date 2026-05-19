import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMagnifyingGlass,
  faHeart,
  faCartShopping,
  faUser,
  faMobileScreenButton,
  faComputer,
  faIcons,
  faCamera,
  faHeadphones,
  faGamepad,
} from "@fortawesome/free-solid-svg-icons";
import "../assets/style/navbar.css";
import { Link } from "react-router-dom";

// const navItem = [
//     {
//         "id": 1,
//         "nameproduct": "Phones"
//     },

//     {
//         "id": 2,
//         "nameproduct": "Computers"
//     },
//     {
//         "id": 3,
//         "nameproduct": "Smart Watch"
//     },
//     {
//         "id": 4,
//         "nameproduct": "Camera"
//     },
//     {
//         "id": 5,
//         "nameproduct": "Heardphones"
//     },
//     {
//         "id": 6,
//         "nameproduct": "Gaming"
//     }

// ]

// const ListnavItem = navItem.map((each) =>
//     <div style={{ width: "120px", color: "lightgray" }} className=' nav-item d-flex align-items-center justify-content-center border-end'>
//         <FontAwesomeIcon icon={faMobileScreenButton} />
//         <a className='nav-link ps-2' href="">{each.nameproduct}</a>
//     </div>
// )

const Navbar = () => {
  return (
    <div className="sticky-top bg-light">
      <div style={{ height: "60px" }} className=" container-fluid row p-0 m-0">
        <div className="col-6 d-flex justify-content-end">
          <Link to='/home'>
            <img style={{ width: "80px", height: "30px", margin: "18px" }} src="/assets/Icon/Logo black.png" alt="cyber logo" />
          </Link>
          <div style={{ width: "350px", height: "35px", marginTop: "10px", fontSize: "13px" }} className="d-flex align-items-center border rounded-2 bg-body-secondary mx-3 text-secondary" >
            <FontAwesomeIcon className="ms-2" icon={faMagnifyingGlass} />
            <input style={{ width: "318px", height: "33px" }} className="rounded-1 bg-body-secondary ms-2 border border-0" type="text" placeholder="Search..." />

          </div>
        </div>
        <div style={{ fontSize: "15px", paddingLeft: "60px", fontFamily: "poppins, san sarif", }} className="nav col-6 d-flex align-items-center">
          <div className="nav-item aText">
            <Link to='/home' className="nav-link text-dark" href=""> Home </Link>
          </div>
          <div className="nav-item aText">
            <Link to='/new' className="nav-link text-dark" href=""> Blog </Link>
          </div>
          <div className="nav-item aText">
            <Link to='/about' className="nav-link text-dark" href=""> About </Link>
          </div>
          <div className="nav-item aText">
            <Link to='/contact' className="nav-link text-dark" href=""> Contact Us </Link>
          </div>
          <div style={{ width: "100px", height: "35px", fontSize: "16px" }} className="d-flex align-items-center justify-content-between px-2">
            <Link to='favorite' ><a href="" className="text-dark"><FontAwesomeIcon icon={faHeart} /></a></Link>
            <Link to='cart' ><a href="" className="text-dark"><FontAwesomeIcon icon={faCartShopping} /></a></Link>
            <Link to='favorite' ><a href="" className="text-dark"><FontAwesomeIcon icon={faUser} /></a></Link>
          </div>
        </div>
      </div>
      {/* component */}
      <div style={{ height: "35px", fontSize: "15px" }} className="container-fluid w-100 bg-dark d-flex align-items-center justify-content-center pe-4" >
        <div style={{ width: "1100px", fontFamily: "poppins, san sarif" }} className="container d-flex justify-content-center ps-4" >
          <div style={{ width: "127px", color: "lightgray" }} className=" nav-item d-flex align-items-center justify-content-center border-end ps-2">
            <FontAwesomeIcon icon={faMobileScreenButton} />
            <Link to={'catalog'} className="text-decoration-none text-white">
              <a className="nav-link ps-2" href=""> Phones </a>
            </Link>
          </div>
          <div style={{ width: "195px", color: "lightgray" }} className=" nav-item d-flex align-items-center justify-content-center border-end">
            <FontAwesomeIcon icon={faComputer} />
            <a className="nav-link ps-2" href=""> Computers </a>
          </div>
          <div style={{ width: "215px", color: "lightgray" }} className=" nav-item d-flex align-items-center justify-content-center border-end">
            <FontAwesomeIcon icon={faIcons} />
            <a className="nav-link ps-2 " href=""> Smart Watch </a>
          </div>
          <div style={{ width: "150px", color: "lightgray" }} className=" nav-item d-flex align-items-center justify-content-center border-end">
            <FontAwesomeIcon icon={faCamera} />
            <a className="nav-link ps-2" href=""> Camera </a>
          </div>
          <div style={{ width: "190px", color: "lightgray" }} className="nav-item d-flex align-items-center justify-content-center border-end" >
            <FontAwesomeIcon icon={faHeadphones} />
            <a className="nav-link ps-2 " href=""> Heardphones </a>
          </div>
          <div style={{ width: "160px", color: "lightgray" }} className=" nav-item d-flex align-items-center justify-content-center ">
            <FontAwesomeIcon icon={faGamepad} />
            <a className="nav-link ps-2" href=""> Gaming </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

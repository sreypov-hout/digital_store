import React from 'react'
import { Link } from 'react-router-dom';

function Banner() {
  return (
    <div style={{fontFamily:"Poppins, sans-serif"}} className='w-100 mt-5 bg-black d-flex align-items-center justify-content-center '>
        <div className='position-absolute text-center text-white'>
          <p className='fs-1'>Big Summer <b>Sale</b></p>
        <p>Commodo fames vitae vitae leo mauris in. Eu consequat.</p>
        <Link to='/catalog' className='btn btn-outline-light px-4 py-2'>Shop Now</Link>
        </div>
        <img className='w-100' src="/assets/image/Banner.png" alt="" />
    </div>
  )
}

export default Banner;
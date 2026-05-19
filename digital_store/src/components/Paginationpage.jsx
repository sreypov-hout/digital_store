import React from 'react';
import Pagination from '../components/Pagination';
// import pagination from '../components/pagination.jsx';
import '../assets/style/pagination.css';

const Page = () => {
  const totalPages = 21;

  return (
    <div className='d-flex justify-content-center space mt-3 mb-4'>
      <Pagination totalPages={totalPages} />
    </div>
  );
};

export default Page;

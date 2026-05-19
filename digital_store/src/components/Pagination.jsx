import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAngleLeft, faAngleRight } from '@fortawesome/free-solid-svg-icons';
import React, { useState } from 'react';

const Pagination = ({ totalPages }) => {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageClick = (page) => {
    setCurrentPage(page);  // Update the current page when clicked
  };

  const handlePreviousClick = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleNextClick = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  // Calculate which page range to display
  const getPageNumbers = () => {
    let startPage = currentPage;
    let endPage = currentPage + 2;

    if (endPage > totalPages) {
      endPage = totalPages;
    }

    const pageNumbers = [];
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return pageNumbers;
  };

  return (
    <div className="pagination">
      <button className='bg-transparent border border-0 text-secondary' onClick={handlePreviousClick} disabled={currentPage === 1}>
        <FontAwesomeIcon className='p-2' icon={faAngleLeft} />
      </button>

      {/* Previous Ellipsis */}
      {currentPage > 2 && <span>...</span>}

      {/* Dynamic Page Numbers */}
      {getPageNumbers().map((page) => (
        <button
          key={page}
          onClick={() => handlePageClick(page)}
          className={currentPage === page ? 'active' : ''}
        >
          {page}
        </button>
      ))}

      {/* Next Ellipsis */}
      {currentPage < totalPages - 1 && <span>...</span>}

      <button className='bg-transparent border border-0 text-secondary' onClick={handleNextClick} disabled={currentPage === totalPages}>
      <FontAwesomeIcon className='p-2' icon={faAngleRight} />
      </button>
    </div>
  );
};

export default Pagination;

import React, { useState } from 'react';

const PriceRangeSlider = () => {
  const [minPrice, setMinPrice] = useState(150);
  const [maxPrice, setMaxPrice] = useState(2000); // Change 5000 to your max value
  const [range, setRange] = useState([150, 2000]); // Initial range

  const handleSliderChange = (event) => {
    const value = event.target.value;
    setRange([value, maxPrice]); // Update min while keeping max constant
  };

  const handleMaxChange = (event) => {
    const newMax = event.target.value;
    setMaxPrice(newMax);
    if (newMax < range[0]) {
      setRange([newMax, newMax]);
    }
  };

  return (
    <div>
      <h3>Price</h3>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="number"
          value={range[0]}
          onChange={(e) => setRange([e.target.value, range[1]])}
          style={{ width: '100px' }}
        />
        <span style={{ margin: '0 10px' }}>to</span>
        <input
          type="number"
          value={range[1]}
          onChange={handleMaxChange}
          style={{ width: '100px' }}
        />
      </div>
      <input
        type="range"
        min={minPrice}
        max={maxPrice}
        value={range[0]}
        onChange={handleSliderChange}
        style={{ width: '100%' }}
      />
    </div>
  );
};

export default PriceRangeSlider;
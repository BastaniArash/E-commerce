import React, { useState } from 'react';

function ProductQuantitySelector() {
  const [quantity, setQuantity] = useState(1);
  const maxQuantity = 5;
  const quantityOptions = Array.from({ length: maxQuantity }, (_, i) => i + 1);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newQuantity = Number(e.target.value);
    setQuantity(newQuantity);
    setQuantity(newQuantity);

    return (
      <div
        style={{
          padding: '20px',
          border: '1px solid #007bff',
          borderRadius: '8px',
          maxWidth: '300px',
        }}
      >
        <label
          htmlFor="quantity-select"
          style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}
        >
          Select Quantity for Purchase:
        </label>

        <select
          id="quantity-select"
          value={quantity}
          onChange={handleQuantityChange}
          style={{
            padding: '8px',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        >
          {quantityOptions.map((num) => (
            <option
              key={num}
              value={num}
            >
              {num}
            </option>
          ))}
        </select>

        <p style={{ marginTop: '15px' }}>
          Selected Quantity: <strong>{quantity}</strong>
        </p>
      </div>
    );
  };
}

export default ProductQuantitySelector;

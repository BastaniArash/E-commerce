import React, { useRef, useEffect } from 'react';

const SelectOptionMenu = ({ max = 5 }) => {
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const savedValue = localStorage.getItem('selectQuantity');
    if (savedValue && selectRef.current) {
      selectRef.current.value = savedValue;
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    localStorage.setItem('selectQuantity', e.target.value);
  };

  return (
    <div className="w-16 dir-rtl border border-blue-500 bg-white dark:bg-[var(--color-bg-dark)] text-[var(--color-bg-dark)] dark:text-white">
      <select
        className="w-full bg-white text-[var(--color-black)] dark:bg-[var(--color-bg-dark)] dark:text-[var(--color-white)]"
        dir="rtl"
        ref={selectRef}
        name="selectQuantity"
        id="selectQuantity"
        onChange={handleChange}
      >
        {Array.from({ length: max }, (_, i) => i + 1).map((num) => (
          <option
            key={num}
            value={num}
            className="text-right"
          >
            {num}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectOptionMenu;

type filterOption = {
  filterId: number;
  brand: string;
  onCategoryChange: (category: string) => void;
};

const FilterUserShop = ({
  filterId,
  brand,
  isChecked,
  onCategoryChange,
}: filterOption[]) => {
  const handleChange = (e) => {
    onCategoryChange(e.target.value);
  };

  return (
    <div className="flex justify-between w-[70%]  mr-3 mt-2 " key={filterId}>
      <label
        htmlFor={`brand-${filterId}`}
        className="flex items-center gap-3 w-full cursor-pointer mt-3"
      >
        <input
          id={`brand-${filterId}`}
          type="checkbox"
          value={brand}
          className="appearance-none w-5 h-5 border-2 border-gray-500 rounded-full dark:bg-[var(--color-white)]
                 checked:bg-[var(--color-pink-secondry)] checked:border-[var(--color-pink-secondry)] 
                 relative cursor-pointer transition duration-200
                 before:content-['✔'] before:absolute before:inset-0 before:flex 
                 before:items-center before:justify-center before:text-white 
                 before:opacity-0 checked:before:opacity-100"
          onChange={handleChange}
          checked={isChecked} 
          onChange={() => onCategoryChange(filterId)}
        />
        <span className="text-[var(--color-black)] dark:text-[var(--color-white)]">
          {brand}
        </span>
      </label>
    </div>
  );
};

export default FilterUserShop;

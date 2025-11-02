import Button from "./UI/Button";

interface Products {
  _id: string;
  image: string;
  name: string;
  brand: string;
  price: string;
  description: string;
  date: string;
}

const AdminProductCard = ({
  _id,
  image,
  name,
  price,
  description,
  date,
}: Products) => {
  return (
    <div className="flex flex-row dark:bg-[var(--color-gray-primary)] bg-[var(--color-gray-card)] p-6 rounded-md gap-7 h-56">
      {/* تصویر */}
      <div className="w-44 h-full flex items-center justify-center bg-[#0f172a]/30 rounded-md overflow-hidden">
        <img
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          src={image}
          alt="product"
        />
      </div>

      {/* محتوا */}
      <div className="flex flex-col justify-between flex-1 overflow-hidden">
        {/* نام و تاریخ */}
        <div className="flex justify-between items-center">
          <h2 className="font-medium text-xl align-middle text-[var(--color-black)] dark:text-[var(--color-white)] truncate">
            {name}
          </h2>
          <p className="text-[var(--color-gray-card)] text-xs whitespace-nowrap">{date}</p>
        </div>

        {/* توضیحات */}
        <div className="dark:text-[var(--color-gray-card)] text-black  text-sm font-medium line-clamp-2 overflow-hidden">
          {description}
        </div>

        {/* دکمه و قیمت */}
        <div className="flex justify-between items-center mt-2">
          <Button
            to={`/admin/allproduct/edit/${_id}`}
            children="مشاهده بیشتر"
            className="bg-[var(--button-primary)] rounded-md px-2 py-2"
          />
          <p className="dark:text-[var(--color-white)] text-[var(--color-black)]">
            {price.toLocaleString()} تومان
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminProductCard;

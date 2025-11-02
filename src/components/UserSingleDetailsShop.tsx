interface ShoppingProgressTableRowProps {
  image: string;
  name: string;
  quantity: number;
  price: number;
}

const UserSingleDetailsShop = ({
  image,
  name,
  quantity,
  price,
}: ShoppingProgressTableRowProps) => {
  const finalPrice = quantity * price;
  return (
    <tr>
      <td className="px-4 py-2 text-right dark:text-[var(--color-white)] text-[var(--color-black)]">
        <img
          src={image}
          alt={name}
          className="w-14 h-14 object-cover rounded-md dark:text-[var(--color-white)] text-[var(--color-black)]"
        />
      </td>
      <td className="w-full px-4 py-2 text-right dark:text-[var(--color-white)] text-[var(--color-black)]">
        {name}
      </td>
      <td className="px-4 py-2 text-center dark:text-[var(--color-white)] text-[var(--color-black)]">
        {quantity}
      </td>
      <td className="px-4 py-2 text-left dark:text-[var(--color-white)] text-[var(--color-black)]">
        {price.toLocaleString()} تومان
      </td>
      <td className="px-4 py-2 text-left dark:text-[var(--color-white)] text-[var(--color-black)]">
        {finalPrice.toLocaleString()} تومان
      </td>
    </tr>
  );
};
export default UserSingleDetailsShop;

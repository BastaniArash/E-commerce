import { useEffect, useState } from 'react';
import ProductCard from '../UI/ProductCard';
import type { Product } from '../productData';
import api from '../../api/axios';
import { useFavContext } from '../../context/useFavContext';

const HomePageUserGrid = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const { fav, addToFav } = useFavContext();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await api.get('/products/allproducts');
        if (Array.isArray(res.data)) {
          setProducts(res.data);
        } else {
          console.error('Data is not an array:', res.data);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="grid grid-cols-2 px-8 gap-x-8 gap-y-15 pt-0  w-[45%] ">
      {products.slice(0, 4).map((product) => {
        const isFavorite = fav?.some((item: any) => item._id === (product._id || product.id));
        
        return (
          <ProductCard
            key={product._id || product.id}
            productId={product._id || product.id}
            productName={product.name}
            productImg={product.image}
            productPrice={product.price}
            productIsFavorited={isFavorite || false}
            onFavoriteClick={() => addToFav({
              _id: product._id || product.id,
              name: product.name,
              image: product.image,
              price: product.price,
              brand: product.brand,
              description: product.description,
              category: product.category
            })}
          />
        );
      })}
    </div>
  );
};

export default HomePageUserGrid;

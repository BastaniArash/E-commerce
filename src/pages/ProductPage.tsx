import SingleProductInformation from "../components/SingleProductInformation";
import { useParams } from "react-router-dom";
import ProductPageQuoteForm from "../components/ProductPageQuoteForm";

const ProductPage = () => {
  const { productId : id } = useParams<{ productId: string }>();

  if (!id) return null;

  return (
    <div>
      <SingleProductInformation id={id} />
      <ProductPageQuoteForm id={id} />
    </div>
  );
};

export default ProductPage;

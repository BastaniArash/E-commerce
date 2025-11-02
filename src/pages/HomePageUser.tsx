import HomePageUserGrid from '../components/UI/HomePageUserGrid';
import EspecialProducts from '../components/UI/EspecialProducts';
import ProductSlider from '../components/UI/ProductSlider';

const HomePageUser = () => {

  return (
    <div className="w-[95%] mb-20 mt-4  justify-between mx-20 ">
      <section className="flex justify-between items-start mb-8">
        <HomePageUserGrid />
        <ProductSlider />
      </section>
      <EspecialProducts />
    </div>
  );
};

export default HomePageUser;

import HomePageUserGrid from '../components/UI/HomePageUserGrid';
import EspecialProducts from '../components/UI/EspecialProducts';
import ProductSlider from '../components/UI/ProductSlider';

const HomePageUser = () => {

  return (
    <div className="w-full max-w-7xl mx-auto px-4 mb-20 mt-4 ">
      <section className="flex flex-col lg:flex-row gap-4 justify-between items-start mb-8">
        <HomePageUserGrid />
        <ProductSlider />
      </section>
      <EspecialProducts />
    </div>
  );
};

export default HomePageUser;

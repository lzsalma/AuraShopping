import { Link } from "react-router-dom";
import { productOfTheYear } from "../../assets/images";
import { Button } from "../ui/button";

const ProductOfTheYear = () => {
  return (
    <Link to="/shop" className="group block">
      <div className="w-full h-96 bg-gradient-to-br from-gray-50 to-gray-100 md:bg-transparent relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
        <img
          src={productOfTheYear}
          alt="productImage"
          className="absolute left-16 top-0 h-full w-auto max-w-[50%] object-contain mix-blend-multiply hidden md:inline-block group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="w-full md:w-2/3 xl:w-1/2 h-96 absolute px-6 md:px-8 top-0 right-0 flex flex-col items-start gap-6 justify-center bg-gradient-to-r md:bg-gradient-to-l from-white/95 via-white/90 to-transparent backdrop-blur-sm">
          <div className="space-y-4 max-w-lg">
            <h2 className="text-5xl font-scriptFont text-accent -mb-2">
              Perfume of the Year
            </h2>
            <h3 className="text-3xl font-bold text-primary">
              Essence of Elegance
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Discover our exclusive collection. Each scent is a masterpiece, crafted to define your aura and leave a lasting impression.
            </p>
          </div>
          <Button className="px-8 py-4 text-lg font-semibold bg-black hover:bg-gray-800 text-white rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 transition-all duration-300">
            Shop Now
          </Button>
        </div>
      </div>
    </Link>
  );
};

export default ProductOfTheYear;

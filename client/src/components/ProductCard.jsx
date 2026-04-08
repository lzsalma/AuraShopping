import { useNavigate } from "react-router-dom";
import { useState } from "react";
import PropTypes from "prop-types";
import AddToCartButton from "./AddToCartButton";
import PriceContainer from "./PriceContainer";

const ProductCard = ({ item, viewMode = "grid", className = "" }) => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  if (!item) return null;

  const handleProductDetails = () => {
    navigate(`/product/${item?._id}`, {
      state: {
        item: item,
      },
    });
  };

  if (viewMode === "list") {
    return (
      <div
        className={`w-full bg-white border-b border-gray-100 hover:bg-gray-50 transition-all duration-300 py-6 ${className}`}
      >
        <div className="flex gap-6 items-center">
          {/* Image Container */}
          <div className="w-32 h-32 flex-shrink-0 relative overflow-hidden bg-white">
            <div
              onClick={handleProductDetails}
              className="w-full h-full cursor-pointer"
            >
              <img
                className="w-full h-full object-contain"
                src={item?.images?.[0] || item?.image}
                alt={item?.name}
              />
            </div>

            {/* Sale Badge */}
            {item?.offer && (
              <div className="absolute top-0 left-0">
                {item?.discountedPercentage > 0 && (
                  <span className="bg-accent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-wide">
                    -{item.discountedPercentage}%
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex-1 flex justify-between items-center gap-4">
            <div className="flex-1">
              {item?.brand && (
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                  {item.brand}
                </p>
              )}
              <h3
                className="text-base font-bold text-primary cursor-pointer hover:underline decoration-1 underline-offset-2 transition-all"
                onClick={handleProductDetails}
              >
                {item?.name}
              </h3>
              {item?.description && (
                <p className="text-gray-500 text-sm line-clamp-1 mt-1 font-light">
                  {item.description}
                </p>
              )}
            </div>

            <div className="flex items-center gap-8">
              <div className="text-right">
                <PriceContainer item={item} className="justify-end" />
              </div>

              <div className="w-40">
                <AddToCartButton item={item} />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid view (default)
  return (
    <div
      className={`w-full relative group bg-white transition-all duration-300 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-white mb-4">
        <div
          onClick={handleProductDetails}
          className="w-full aspect-[4/5] overflow-hidden cursor-pointer"
        >
          <img
            className="w-full h-full object-contain transition-transform duration-700 ease-out group-hover:scale-105"
            src={item?.images?.[0] || item?.image}
            alt={item?.name}
          />
        </div>

        {/* Badges */}
        <div className="absolute top-2 left-0 flex flex-col gap-1">
          {item?.offer && item?.discountedPercentage > 0 && (
            <span className="bg-accent text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest shadow-sm">
              -{item.discountedPercentage}%
            </span>
          )}
          {item?.badge && (
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest shadow-sm">
              New
            </span>
          )}
        </div>

        {/* Quick Look Overlay - Smooth Fade */}
        <div
          className={`absolute bottom-0 left-0 right-0 bg-primary/90 backdrop-blur-[2px] text-center py-4 transform transition-all duration-700 ease-in-out ${isHovered ? "opacity-100" : "opacity-0"
            }`}
        >
          <button
            onClick={handleProductDetails}
            className="text-xs font-bold text-white uppercase tracking-widest hover:text-accent transition-colors"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="text-center flex flex-col items-center px-2 pb-4">
        {item?.brand && (
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
            {item.brand}
          </p>
        )}

        <h3
          className="text-lg font-bold text-primary leading-tight mb-2 min-h-[2.5em] cursor-pointer hover:underline decoration-1 underline-offset-4 font-titleFont"
          onClick={handleProductDetails}
        >
          {item?.name}
        </h3>

        {/* Price */}
        <div className="mb-4 w-full flex justify-center">
          <PriceContainer item={item} className="justify-center" />
        </div>

        {/* Add to Cart - Always visible */}
        <div className="w-full">
          <AddToCartButton item={item} />
        </div>
      </div>
    </div>
  );
};

ProductCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string,
    name: PropTypes.string,
    image: PropTypes.string,
    images: PropTypes.arrayOf(PropTypes.string),
    offer: PropTypes.bool,
    badge: PropTypes.bool,
    discountedPercentage: PropTypes.number,
    brand: PropTypes.string,
    category: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  viewMode: PropTypes.oneOf(["grid", "list"]),
  className: PropTypes.string,
};

export default ProductCard;

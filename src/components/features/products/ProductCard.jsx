import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES, generateRoute } from '../../../constants/routes/routes';
import { formatPrice } from '../../../utils/formatters/priceFormatter';
import { useAddToCart } from '../../../hooks';

const ProductCard = ({ product }) => {
  const { handleAddToCart, isLoading } = useAddToCart();

  const handleClick = async (e) => {
    e.preventDefault();
    await handleAddToCart(product, 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={generateRoute(ROUTES.PRODUCT_DETAIL, { id: product.id })}>
        <div className="aspect-w-1 aspect-h-1 bg-gray-200">
          <img
            src={product.images?.[0] || '/placeholder.jpg'}
            alt={product.name}
            className="w-full h-48 object-cover"
          />
        </div>
      </Link>
      <div className="p-4">
        <Link to={generateRoute(ROUTES.PRODUCT_DETAIL, { id: product.id })}>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xl font-bold text-blue-600">
              {formatPrice(product.discountPrice || product.price)}
            </span>
            {product.discountPrice && (
              <span className="text-sm text-gray-500 line-through ml-2">
                {formatPrice(product.price)}
              </span>
            )}
          </div>
          <button
            onClick={handleClick}
            disabled={isLoading || product.stock === 0}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;


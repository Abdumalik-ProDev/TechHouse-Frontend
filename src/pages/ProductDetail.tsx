import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { Check, Shield, Truck, ArrowLeft } from 'lucide-react';
export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === id);
  const [isAdding, setIsAdding] = useState(false);
  if (!product) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-medium text-gray-900">
          Product not found
        </h2>
        <Button
          onClick={() => navigate('/shop')}
          variant="secondary"
          className="mt-8">

          Back to Shop
        </Button>
      </div>);

  }
  const handleAddToCart = () => {
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 500);
  };
  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center text-gray-500 hover:text-gray-900 transition-colors mb-8 group">

        <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="relative aspect-square bg-gray-50 rounded-3xl overflow-hidden group">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-center mix-blend-multiply hover:scale-105 transition-transform duration-700" />

          {product.isNew &&
          <span className="absolute top-6 left-6 bg-orange-50 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
              New Release
            </span>
          }
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-sm font-semibold text-orange-600 uppercase tracking-wider mb-2">
              {product.category}
            </p>
            <h1 className="text-4xl md:text-5xl font-medium text-gray-900 mb-4">
              {product.name}
            </h1>
            <p className="text-3xl font-light text-gray-900">
              {product.displayPrice}
            </p>
          </div>

          <p className="text-xl text-gray-500 font-light leading-relaxed">
            {product.description}
          </p>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">
              Key Features
            </h3>
            <ul className="grid grid-cols-1 gap-3">
              {product.features.map((feature, index) =>
              <li key={index} className="flex items-center text-gray-600">
                  <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center mr-3 flex-shrink-0">
                    <Check className="w-3 h-3 text-blue-600" />
                  </div>
                  {feature}
                </li>
              )}
            </ul>
          </div>

          <div className="pt-8 border-t border-gray-100 space-y-6">
            <div className="flex gap-4">
              <Button
                onClick={handleAddToCart}
                className="flex-1"
                disabled={isAdding}>

                {isAdding ? 'Added to Cart' : 'Add to Cart'}
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center text-sm text-gray-500">
                <Truck className="w-5 h-5 mr-3 text-gray-400" />
                Free Shipping
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <Shield className="w-5 h-5 mr-3 text-gray-400" />2 Year Warranty
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Button } from '../components/Button';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
export function Cart() {
  const { items, removeFromCart, updateQuantity, subtotal } = useCart();
  const navigate = useNavigate();
  if (items.length === 0) {
    return (
      <div className="pt-32 pb-24 px-6 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-light text-gray-900 mb-4">
          Your cart is empty
        </h2>
        <p className="text-gray-500 mb-8">
          Looks like you haven't added anything yet.
        </p>
        <Button onClick={() => navigate('/shop')}>Start Shopping</Button>
      </div>);

  }
  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <h1 className="text-4xl font-light text-gray-900 mb-12">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          {items.map((item) =>
          <div
            key={item.id}
            className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-gray-50 rounded-3xl">

              <div className="w-24 h-24 bg-white rounded-2xl overflow-hidden flex-shrink-0">
                <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover mix-blend-multiply" />

              </div>

              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-lg font-medium text-gray-900">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-sm">{item.category}</p>
                <p className="text-blue-600 font-medium mt-1">
                  {item.displayPrice}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center bg-white rounded-full px-2 py-1 shadow-sm">
                  <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors">

                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center font-medium text-gray-900">
                    {item.quantity}
                  </span>
                  <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors">

                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                onClick={() => removeFromCart(item.id)}
                className="p-3 text-gray-400 hover:text-red-500 transition-colors bg-white rounded-full shadow-sm">

                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-gray-50 p-8 rounded-3xl sticky top-32">
            <h3 className="text-xl font-medium text-gray-900 mb-6">
              Order Summary
            </h3>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax (est.)</span>
                <span>${(subtotal * 0.08).toFixed(2)}</span>
              </div>
              <div className="pt-4 border-t border-gray-200 flex justify-between text-lg font-semibold text-gray-900">
                <span>Total</span>
                <span>${(subtotal * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <Button className="w-full justify-between group">
              Checkout
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </div>);

}
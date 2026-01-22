import React from 'react';
import { ProductCard } from './ProductCard';
const products = [
{
  id: '1',
  name: 'Studio Pro Wireless',
  price: '$349',
  category: 'Audio',
  image:
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop',
  isNew: true
},
{
  id: '2',
  name: 'Watch Series X',
  price: '$399',
  category: 'Wearables',
  image:
  'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
  isNew: true
},
{
  id: '3',
  name: 'MacBook Air M3',
  price: '$1,299',
  category: 'Computing',
  image:
  'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '4',
  name: 'HomePod Mini',
  price: '$99',
  category: 'Home',
  image:
  'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '5',
  name: 'iPad Air',
  price: '$599',
  category: 'Tablets',
  image:
  'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '6',
  name: 'Magic Keyboard',
  price: '$149',
  category: 'Accessories',
  image:
  'https://images.unsplash.com/photo-1587829741301-dc798b91add1?q=80&w=1000&auto=format&fit=crop'
},
{
  id: '7',
  name: 'iPhone 15 Pro',
  price: '$999',
  category: 'Mobile',
  image:
  'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?q=80&w=1000&auto=format&fit=crop',
  isNew: true
},
{
  id: '8',
  name: 'AirPods Max',
  price: '$549',
  category: 'Audio',
  image:
  'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=1000&auto=format&fit=crop'
}];

export function ProductGrid() {
  return (
    <section id="products" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">
            The Collection.
          </h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-light">
            Meticulously crafted for those who appreciate the finer details.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-24">
          {products.map((product) =>
          <ProductCard key={product.id} {...product} />
          )}
        </div>
      </div>
    </section>);

}
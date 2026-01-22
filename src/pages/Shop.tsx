import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Input } from '../components/Input';
import { Select } from '../components/Select';
import { Search } from 'lucide-react';
const categories = [
'All',
'Audio',
'Wearables',
'Computing',
'Home',
'Tablets',
'Accessories',
'Mobile'];

const sortOptions = [
{
  value: 'newest',
  label: 'Newest Arrivals'
},
{
  value: 'price-asc',
  label: 'Price: Low to High'
},
{
  value: 'price-desc',
  label: 'Price: High to Low'
}];

export function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const filteredProducts = useMemo(() => {
    return products.
    filter((product) => {
      const matchesSearch = product.name.
      toLowerCase().
      includes(search.toLowerCase());
      const matchesCategory =
      category === 'All' || product.category === category;
      return matchesSearch && matchesCategory;
    }).
    sort((a, b) => {
      switch (sortBy) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        default:
          return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      }
    });
  }, [search, category, sortBy]);
  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-4xl md:text-5xl font-light text-gray-900">
          Shop All
        </h1>
        <p className="text-xl text-gray-500 font-light">
          Find the perfect tech for your lifestyle.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
        <div className="md:col-span-4 lg:col-span-1 space-y-6">
          <div className="relative">
            <Input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12" />

            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Categories
            </h3>
            <div className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {categories.map((cat) =>
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors lg:text-left lg:px-4 lg:py-3 lg:rounded-xl ${category === cat ? 'bg-blue-600 text-white' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}>

                  {cat}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="md:col-span-4 lg:col-span-3">
          <div className="flex justify-end mb-8">
            <div className="w-full md:w-64">
              <Select
                options={sortOptions}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)} />

            </div>
          </div>

          {filteredProducts.length > 0 ?
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
              {filteredProducts.map((product) =>
            <Link key={product.id} to={`/product/${product.id}`}>
                  <ProductCard {...product} />
                </Link>
            )}
            </div> :

          <div className="text-center py-24 bg-gray-50 rounded-3xl">
              <p className="text-xl text-gray-500">
                No products found matching your criteria.
              </p>
              <button
              onClick={() => {
                setSearch('');
                setCategory('All');
              }}
              className="mt-4 text-blue-600 hover:text-blue-700 font-medium">

                Clear filters
              </button>
            </div>
          }
        </div>
      </div>
    </div>);

}
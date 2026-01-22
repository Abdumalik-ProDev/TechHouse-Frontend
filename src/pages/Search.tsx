import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Input } from '../components/Input';
import { Search as SearchIcon } from 'lucide-react';
export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [searchTerm, setSearchTerm] = useState(query);
  useEffect(() => {
    setSearchTerm(query);
  }, [query]);
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    setSearchParams(
      value ?
      {
        q: value
      } :
      {}
    );
  };
  const results = products.filter(
    (p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );
  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <div className="max-w-2xl mx-auto mb-16">
        <div className="relative">
          <Input
            value={searchTerm}
            onChange={handleSearch}
            placeholder="Search for products..."
            className="pl-12 text-lg py-6"
            autoFocus />

          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
        </div>
      </div>

      {searchTerm &&
      <div className="mb-8 text-gray-500">
          Found {results.length} results for "{searchTerm}"
        </div>
      }

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {results.map((product) =>
        <Link key={product.id} to={`/product/${product.id}`}>
            <ProductCard {...product} />
          </Link>
        )}
      </div>

      {searchTerm && results.length === 0 &&
      <div className="text-center py-24">
          <p className="text-xl text-gray-500">
            No products found. Try a different search term.
          </p>
        </div>
      }
    </div>);

}
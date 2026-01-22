import React from 'react';
interface ProductCardProps {
  id: string;
  name: string;
  price: string;
  category: string;
  image: string;
  isNew?: boolean;
}
export function ProductCard({
  name,
  price,
  category,
  image,
  isNew
}: ProductCardProps) {
  return (
    <div className="group cursor-pointer flex flex-col items-center text-center">
      <div className="relative w-full aspect-square bg-gray-50 rounded-3xl overflow-hidden mb-8 transition-all duration-500 ease-in-out group-hover:shadow-xl group-hover:scale-[1.02]">
        {isNew &&
        <span className="absolute top-4 left-4 text-xs font-semibold text-orange-600 bg-orange-50 px-3 py-1 rounded-full z-10">
            New
          </span>
        }
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-center mix-blend-multiply transition-transform duration-700 ease-out group-hover:scale-110" />

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />
      </div>

      <div className="space-y-2">
        <p className="text-xs font-semibold text-orange-600 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
          {category}
        </p>
        <h3 className="text-xl font-medium text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
          {name}
        </h3>
        <p className="text-gray-500 font-light text-lg">{price}</p>
      </div>
    </div>);

}
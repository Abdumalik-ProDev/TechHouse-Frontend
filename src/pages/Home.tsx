import React from 'react';
import { Hero } from '../components/Hero';
import { ProductGrid } from '../components/ProductGrid';
export function Home() {
  return (
    <div className="animate-fade-in">
      <Hero />
      <ProductGrid />
    </div>);

}
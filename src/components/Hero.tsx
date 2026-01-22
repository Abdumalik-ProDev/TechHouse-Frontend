import React from 'react';
export function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-gray-900 leading-tight">
            The future of sound.
            <br />
            <span className="text-gray-400">Unleashed.</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 font-light max-w-2xl mx-auto leading-relaxed">
            Experience audio clarity like never before with our newest flagship
            headphones. Designed for the purist.
          </p>

          <div className="pt-8">
            <button className="bg-blue-600 text-white px-10 py-4 rounded-full text-lg font-medium hover:bg-blue-700 transition-all duration-300 hover:shadow-lg hover:scale-105 transform">
              Buy Now
            </button>
            <div className="mt-6">
              <a
                href="#products"
                className="text-blue-600 hover:text-blue-700 font-medium text-lg inline-flex items-center group">

                Learn more
                <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-24 md:mt-32 relative max-w-5xl mx-auto">
          <div className="aspect-[16/9] md:aspect-[21/9] w-full relative rounded-3xl overflow-hidden bg-gray-50">
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=2400&auto=format&fit=crop"
              alt="Premium Headphones Hero"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700 ease-out" />

          </div>
        </div>
      </div>
    </section>);

}
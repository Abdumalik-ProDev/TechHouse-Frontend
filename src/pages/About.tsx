import React from 'react';
export function About() {
  return (
    <div className="pt-32 pb-24 px-6 md:px-8 max-w-7xl mx-auto animate-fade-in">
      <div className="max-w-3xl mx-auto text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-8 leading-tight">
          Designing the future of <span className="text-blue-600">living</span>.
        </h1>
        <p className="text-xl text-gray-500 font-light leading-relaxed">
          At Tech House, we believe technology should be invisible, intuitive,
          and inspiring. We curate products that blend seamlessly into your life
          while elevating your everyday experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
        <div className="aspect-[4/3] bg-gray-100 rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop"
            alt="Minimalist office"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />

        </div>
        <div className="aspect-[4/3] bg-gray-100 rounded-3xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1200&auto=format&fit=crop"
            alt="Design process"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />

        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
        <div className="p-8 rounded-3xl bg-gray-50 hover:shadow-xl transition-all duration-300">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-blue-600 text-2xl font-bold">
            01
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-4">
            Quality First
          </h3>
          <p className="text-gray-500">
            We only stock products that meet our rigorous standards for build
            quality and performance.
          </p>
        </div>
        <div className="p-8 rounded-3xl bg-gray-50 hover:shadow-xl transition-all duration-300">
          <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-orange-600 text-2xl font-bold">
            02
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-4">
            Sustainable
          </h3>
          <p className="text-gray-500">
            Committed to reducing e-waste through durable products and
            eco-friendly packaging.
          </p>
        </div>
        <div className="p-8 rounded-3xl bg-gray-50 hover:shadow-xl transition-all duration-300">
          <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 text-purple-600 text-2xl font-bold">
            03
          </div>
          <h3 className="text-xl font-medium text-gray-900 mb-4">Support</h3>
          <p className="text-gray-500">
            Our expert team is always ready to help you get the most out of your
            technology.
          </p>
        </div>
      </div>
    </div>);

}
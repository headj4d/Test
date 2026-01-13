
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-slate-900">
      <div className="container mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Advanced SEO Services That Drive Scalable, Long-Term Growth
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-400 mb-8">
          Ranking today requires more than basic optimization. We build sustainable rankings, technical excellence, and measurable growth — not shortcuts or generic packages.
        </p>
        <div className="flex justify-center gap-4">
          <a 
            href="#cta" 
            className="bg-sky-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-sky-500 transition-all duration-300 transform hover:scale-105"
          >
            Request a Strategy
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

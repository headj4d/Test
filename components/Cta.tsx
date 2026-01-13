
import React from 'react';

const Cta: React.FC = () => {
  return (
    <section id="cta" className="py-20 bg-slate-800/50">
      <div className="container mx-auto px-6 text-center max-w-3xl">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Scale with Advanced SEO Services?</h2>
        <p className="text-lg text-slate-300 mb-8">
          If you want rankings that last, traffic that converts, and SEO aligned with real business growth — advanced SEO services are the next step.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a 
            href="#"
            className="w-full sm:w-auto bg-sky-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-sky-500 transition-colors duration-300 flex items-center justify-center gap-2"
          >
            👉 Request a Custom SEO Strategy
          </a>
          <a 
            href="#"
            className="w-full sm:w-auto bg-slate-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-slate-600 transition-colors duration-300 flex items-center justify-center gap-2"
          >
            👉 Get a Deep Technical SEO Audit
          </a>
          <a 
            href="#"
            className="w-full sm:w-auto bg-slate-700 text-white font-semibold px-6 py-3 rounded-lg hover:bg-slate-600 transition-colors duration-300 flex items-center justify-center gap-2"
          >
            👉 Partner with Us for Whitelabel
          </a>
        </div>
      </div>
    </section>
  );
};

export default Cta;

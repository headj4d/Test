
import React from 'react';

const GrowthIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
);

const StoreIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
);

const ContentIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

const PartnerIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
);


const targetAudiences = [
    {
        icon: GrowthIcon,
        title: 'Small & Growing Businesses',
        description: 'Compete with larger brands by building authority, fixing technical issues, and capturing high-intent organic traffic.',
    },
    {
        icon: StoreIcon,
        title: 'E-Commerce & Shopify Stores',
        description: 'Turn search visibility into revenue with precision SEO across products, categories, filters, and performance.',
    },
    {
        icon: ContentIcon,
        title: 'WordPress & Content-Heavy Sites',
        description: 'Build topical authority and long-term search dominance for blogs, SaaS platforms, and service websites.',
    },
    {
        icon: PartnerIcon,
        title: 'Agencies & Whitelabel SEO Partners',
        description: 'Deliver enterprise-level results under your own brand with our advanced SEO services.',
    },
];

const WhoIsItFor: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Who Our Advanced SEO Services Are For</h2>
            <p className="text-lg text-slate-400">
                Advanced SEO is not about company size - it’s about ambition, competition, and long-term growth goals.
            </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {targetAudiences.map((item, index) => (
                <div key={index} className="bg-slate-800 p-8 rounded-lg border border-slate-700 hover:border-sky-500 hover:scale-105 transition-all duration-300">
                    <div className="mb-4">
                        <item.icon className="h-10 w-10 text-sky-400" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-400">{item.description}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default WhoIsItFor;

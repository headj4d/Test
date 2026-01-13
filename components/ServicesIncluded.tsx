
import React from 'react';
import CheckIcon from './icons/CheckIcon';

const servicesData = [
    {
        title: 'Technical SEO Audits & Advanced Fixes',
        description: 'We uncover and resolve the problems search engines see but users don’t.',
        items: [
            'Deep crawl & indexation analysis',
            'Core Web Vitals & page speed optimization',
            'Site architecture & internal linking fixes',
            'JavaScript SEO & rendering issues',
            'Duplicate content & canonical management',
            'Crawl budget optimization',
            'Log file analysis (where applicable)',
        ],
    },
    {
        title: 'Advanced Keyword Research & Search Intent Mapping',
        description: 'We build keyword strategies based on search behavior, entities, and conversion potential.',
        items: [
            'High-intent commercial & transactional keywords',
            'Semantic & entity-based keyword clustering',
            'Competitor keyword gap analysis',
            'Keyword-to-page mapping at scale',
        ],
    },
    {
        title: 'Advanced On-Page SEO & Content Optimization',
        description: 'We optimize pages to rank, engage, and convert.',
        items: [
            'Advanced title & meta optimization',
            'Header hierarchy & content structure improvements',
            'SERP-driven content optimization',
            'Strategic internal linking for authority',
            'E-E-A-T & trust signal enhancements',
        ],
    },
    {
        title: 'Content Strategy & Topical Authority Building',
        description: 'We design content systems that position your brand as the authority in your niche.',
        items: [
            'Pillar pages & topic cluster strategy',
            'Content gap & competitor analysis',
            'SEO-driven blog & landing page planning',
            'Refreshing and upgrading existing content',
        ],
    },
    {
        title: 'Structured Data & Schema Implementation',
        description: 'We implement structured data to improve SERP appearance and click-through rates.',
        items: [
            'FAQ, Article, Product, Review, Breadcrumb schema',
            'Shopify & WooCommerce product schema',
            'Organization & LocalBusiness schema',
            'Schema validation & monitoring',
        ],
    },
    {
        title: 'Advanced Link Building & Digital PR',
        description: 'We focus on earning high-quality links that strengthen trust and outperform competitors.',
        items: [
            'Authoritative backlink acquisition',
            'Competitor backlink reverse engineering',
            'Digital PR & brand mentions',
            'Toxic link audits & disavow management',
        ],
    },
    {
        title: 'E-Commerce SEO',
        description: 'We optimize store structure, products, and categories to drive consistent organic revenue.',
        items: [
            'Product & category SEO optimization',
            'Faceted navigation & filter SEO fixes',
            'Duplicate URL & parameter handling',
            'Internal linking for collections',
            'Organic traffic → conversion optimization'
        ],
    },
    {
        title: 'International & Global SEO',
        description: 'We help brands rank correctly across countries, languages, and search markets.',
        items: [
            'Hreflang implementation & validation',
            'International site structure strategy',
            'Localized keyword research',
            'Global SERP optimization'
        ],
    },
    {
        title: 'SEO Analytics, Tracking & Ongoing Optimization',
        description: 'We track performance, analyze results, and refine strategy based on real data.',
        items: [
            'GA4 & Google Search Console setup',
            'SEO dashboards & KPI tracking',
            'Monthly performance reporting',
            'Algorithm update monitoring',
            'Ongoing optimization & scaling'
        ],
    },
    {
        title: 'Whitelabel Advanced SEO Services for Agencies',
        description: 'We act as your behind-the-scenes SEO team while you retain full brand ownership.',
        items: [
            'Fully whitelabeled delivery',
            'NDA-ready collaboration',
            'Scalable execution processes',
            'Client-ready reporting'
        ],
    },
];

const ServicesIncluded: React.FC = () => {
    return (
        <section className="py-20 bg-slate-800/50">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What’s Included in Our Advanced SEO Services</h2>
                    <p className="text-lg text-slate-400">
                        Advanced SEO works best when strategy, technology, and execution are aligned. Below is what makes our service truly advanced.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {servicesData.map((service, index) => (
                        <div key={index} className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                            <h3 className="text-xl font-bold text-sky-400 mb-2">{service.title}</h3>
                            <p className="text-slate-400 mb-4">{service.description}</p>
                            <ul className="space-y-2">
                                {service.items.map((item, itemIndex) => (
                                    <li key={itemIndex} className="flex items-start">
                                        <CheckIcon className="h-5 w-5 text-green-400 mt-1 mr-2 flex-shrink-0" />
                                        <span className="text-slate-300">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesIncluded;

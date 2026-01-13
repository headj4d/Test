
import React from 'react';

const processItems = [
    { title: 'Deep SEO & Competitor Analysis' },
    { title: 'Custom Advanced SEO Strategy' },
    { title: 'Technical & Strategic Execution' },
    { title: 'Measurement, Optimization & Scaling' },
];

const WhyChooseUs: React.FC = () => {
    return (
        <section className="py-20 bg-slate-800/50">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose Our Advanced SEO Services</h2>
                        <p className="text-lg text-slate-300">
                            Advanced SEO requires experience, systems, and long-term thinking. We combine technical expertise, strategic clarity, and business focus to deliver results that scale.
                        </p>
                    </div>
                    <div>
                        <h3 className="text-2xl font-semibold text-white mb-6">Our Advanced SEO Process</h3>
                        <div className="space-y-4">
                            {processItems.map((item, index) => (
                                <div key={index} className="flex items-center p-4 bg-slate-700/50 rounded-lg">
                                    <div className="flex items-center justify-center h-8 w-8 rounded-full bg-sky-600 text-white font-bold mr-4 flex-shrink-0">
                                        {index + 1}
                                    </div>
                                    <span className="text-lg text-slate-200">{item.title}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;

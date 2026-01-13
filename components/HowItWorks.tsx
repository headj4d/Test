
import React from 'react';

const processSteps = [
    {
        step: 1,
        title: 'Initial Discovery & Access Setup',
        description: 'We understand your business goals and current SEO state. You provide website details and analytics access — no changes yet.',
    },
    {
        step: 2,
        title: 'Deep SEO Audit & Competitive Analysis',
        description: 'We analyze technical issues, content gaps, and competitors. You receive a clear summary of findings and opportunities.',
    },
    {
        step: 3,
        title: 'Custom Advanced SEO Strategy Creation',
        description: 'We create a tailored SEO roadmap outlining fixes, content, authority building, and growth priorities.',
    },
    {
        step: 4,
        title: 'Technical Fixes & SEO Implementation',
        description: 'We execute technical fixes, content optimization, schema, and internal linking — fully managed.',
    },
    {
        step: 5,
        title: 'Authority Building & Growth Activities',
        description: 'We strengthen trust and rankings through links, PR, and competitive positioning.',
    },
    {
        step: 6,
        title: 'Tracking, Reporting & Optimization',
        description: 'You receive monthly reports, KPI tracking, and continuous improvements based on data.',
    },
    {
        step: 7,
        title: 'Scaling Results Over Time',
        description: 'As results grow, we expand keywords, markets, content, and conversions.',
    },
];

const HowItWorks: React.FC = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How Our Advanced SEO Services Work</h2>
                    <p className="text-lg text-slate-400">
                        Advanced SEO can feel complex so we make the process clear, structured, and transparent. Here’s exactly what working with us looks like.
                    </p>
                </div>
                <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-slate-700 transform -translate-x-1/2 hidden md:block"></div>
                    {processSteps.map((item, index) => (
                        <div key={index} className="mb-8 flex md:justify-between items-center w-full"
                            style={{ flexDirection: index % 2 === 0 ? 'row' : 'row-reverse' }}>
                            <div className="hidden md:block w-5/12"></div>
                            <div className="z-10 flex items-center justify-center w-12 h-12 bg-sky-600 rounded-full text-white font-bold text-xl flex-shrink-0">
                                {item.step}
                            </div>
                            <div className="bg-slate-800 rounded-lg p-6 w-full md:w-5/12 border border-slate-700">
                                <h3 className="font-bold text-white text-lg mb-1">{item.title}</h3>
                                <p className="text-slate-400">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;

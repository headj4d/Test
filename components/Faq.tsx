
import React, { useState } from 'react';
import ChevronDownIcon from './icons/ChevronDownIcon';

const faqData = [
    {
        question: 'What is the difference between basic SEO and advanced SEO services?',
        answer: 'Basic SEO covers surface-level optimization. Advanced SEO focuses on technical fixes, authority, content systems, and competitive strategies.',
    },
    {
        question: 'Are advanced SEO services worth it for small businesses?',
        answer: 'Yes — especially in competitive markets or for long-term growth. It helps build a strong foundation to compete effectively.',
    },
    {
        question: 'How long does it take to see results from advanced SEO?',
        answer: 'Initial improvements in metrics like crawlability and indexing can be seen within 1–3 months. Stronger organic traffic and ranking growth typically becomes significant over 3–6+ months.',
    },
    {
        question: 'Do you offer advanced SEO for Shopify and WordPress?',
        answer: 'Yes. We specialize in providing advanced SEO services for Shopify, WordPress, and WooCommerce platforms, addressing their unique technical challenges.',
    },
    {
        question: 'Can agencies resell your advanced SEO services?',
        answer: 'Yes. We provide comprehensive whitelabel advanced SEO services, allowing agencies to offer high-level SEO under their own brand.',
    },
    {
        question: 'Is advanced SEO suitable for global websites?',
        answer: 'Absolutely. Our services include full international and global SEO strategies, including hreflang implementation, localized keyword research, and global site structure planning.',
    },
];

const AccordionItem: React.FC<{ question: string; answer: string; }> = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border-b border-slate-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left py-5 px-2"
            >
                <span className="text-lg font-medium text-white">{question}</span>
                <ChevronDownIcon className={`w-6 h-6 text-slate-400 transition-transform duration-300 ${isOpen ? 'transform rotate-180' : ''}`} />
            </button>
            <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                 <div className="pb-5 px-2 text-slate-300">
                    {answer}
                </div>
            </div>
        </div>
    );
};


const Faq: React.FC = () => {
    return (
        <section className="py-20">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Frequently Asked Questions</h2>
                </div>
                <div className="space-y-2">
                    {faqData.map((item, index) => (
                        <AccordionItem key={index} question={item.question} answer={item.answer} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Faq;

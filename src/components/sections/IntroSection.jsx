import { useEffect, useRef } from 'react';
import { TrendingUp, Bot, Shuffle } from 'lucide-react';
import ArcReactor from '../intro/ArcReactor';
import FeatureCard from '../intro/FeatureCard';

const IntroSection = () => {
    const titleRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.style.animation = 'fadeUp 1s ease 0.2s forwards';
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );

        if (titleRef.current) observer.observe(titleRef.current);
        if (textRef.current) observer.observe(textRef.current);

        return () => observer.disconnect();
    }, []);

    return (
        <section id="intro" className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-dark-bg to-[#1a1f24] px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="container mx-auto w-full">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
                    <div className="order-2 lg:order-1 hidden lg:block">
                        <ArcReactor />
                    </div>

                    <div className="order-1 lg:order-2 text-center lg:text-left">
                        <h2 ref={titleRef} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 opacity-0 translate-y-8">
                            The SigmaValue Product Ecosystem for Integrated Development Management
                        </h2>
                        <p ref={textRef} className="text-base sm:text-lg lg:text-xl leading-relaxed opacity-90 mb-8 sm:mb-10 lg:mb-12 opacity-0 translate-y-8">
                            Our interconnected suite of AI-powered products works seamlessly together to transform every stage of the development lifecycle, delivering unprecedented efficiency, insights, and ROI.
                        </p>

                        <div className="grid gap-4 sm:gap-6 lg:gap-8">
                            <FeatureCard icon="TrendingUp" title="Data-Driven Intelligence" description="Leverage comprehensive market data, predictive analytics, and AI insights to make informed decisions at every stage of development." />
                            <FeatureCard icon="Bot" title="AI-Powered Automation" description="Automate repetitive tasks, generate insights, and optimize processes across land sourcing, design, construction, and sales." />
                            <FeatureCard icon="Shuffle" title="Seamless Integration" description="Our products work together as a unified system, sharing data and insights to create a cohesive development management platform." />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default IntroSection;

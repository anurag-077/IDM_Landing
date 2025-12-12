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
        <section id="intro" className="section-dark intro-section py-5 py-lg-0">
            <div className="container w-100">
                <div className="row align-items-center g-4 g-lg-5">
                    <div className="order-2 order-lg-1 col-lg-6 d-none d-lg-block">
                        <ArcReactor />
                    </div>

                    <div className="order-1 order-lg-2 col-lg-6 text-center text-lg-start">
                        <h2 ref={titleRef} className="section-heading fw-bold mb-2 mb-lg-3 reveal" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)' }}>
                            The SigmaValue Product Ecosystem for Integrated Development Management
                        </h2>
                        <p ref={textRef} className="lead section-lead reveal mb-3 mb-lg-4" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)' }}>
                            Our interconnected suite of AI-powered products works seamlessly together to transform every stage of the development lifecycle, delivering unprecedented efficiency, insights, and ROI.
                        </p>

                        <div className="d-flex flex-column gap-2 gap-md-3">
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

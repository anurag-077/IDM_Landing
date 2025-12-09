import { useEffect, useRef } from 'react';

const CTASection = () => {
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
        <section id="cta" className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-dark-bg to-[#1a1f24] border-t border-primary-green/20 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
            <div className="container mx-auto text-center flex flex-col justify-center w-full">
                <h2 ref={titleRef} className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 opacity-0 translate-y-8">
                    Ready to Build an AI-Powered Integrated Development Management Stack?
                </h2>
                <p ref={textRef} className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6 sm:mb-8 lg:mb-10 opacity-90 opacity-0 translate-y-8">
                    Book a strategy session with SigmaValue to align your land sourcing, feasibility, funding, development, and asset management workflows.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                    <button className="bg-gradient-to-br from-primary-green to-success-light border-none px-6 sm:px-8 lg:px-9 py-3 sm:py-3.5 font-semibold rounded-lg transition-all duration-300 relative overflow-hidden shadow-[0_4px_15px_rgba(68,140,116,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(68,140,116,0.4)] text-sm sm:text-base w-full sm:w-auto
            before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-full">
                        Book Strategy Session
                    </button>
                    <button className="px-6 sm:px-8 lg:px-9 py-3 sm:py-3.5 font-semibold rounded-lg transition-all duration-300 relative overflow-hidden border border-white/30 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(255,255,255,0.1)] text-sm sm:text-base w-full sm:w-auto
            before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent before:transition-all before:duration-500 hover:before:left-full">
                        Download IDM Deck (PDF)
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;

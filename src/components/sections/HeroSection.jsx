import HeroAnimation from '../hero/HeroAnimation';
import FloatingOrb from '../hero/FloatingOrb';

const HeroSection = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center relative overflow-hidden bg-gradient-to-br from-dark-bg to-[#1a1f24] px-4 sm:px-6 lg:px-8">
            <HeroAnimation />

            <div className="container mx-auto relative z-10 w-full">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 sm:py-16 lg:py-20">
                    <div className="text-center lg:text-left">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 sm:mb-6 bg-gradient-to-r from-white to-[#a8d5ba] bg-clip-text text-transparent opacity-0 translate-y-8 animate-fadeUp"
                            style={{ animationDelay: '0.2s' }}>
                            AI-Powered Integrated Development Management
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed mb-6 sm:mb-8 lg:mb-10 opacity-90 opacity-0 translate-y-8 animate-fadeUp"
                            style={{ animationDelay: '0.4s' }}>
                            SigmaValue manages the complete project lifecycle — from land sourcing and feasibility to funding, design, construction, sales, and asset management.
                        </p>

                        <div className="mb-4 sm:mb-6 flex flex-wrap gap-2 sm:gap-3 justify-center lg:justify-start">
                            <span className="bg-primary-green/15 text-primary-green font-semibold px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full border border-primary-green/30 opacity-0 translate-y-5 animate-fadeUp transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(68,140,116,0.2)] text-xs sm:text-sm"
                                style={{ animationDelay: '0.6s' }}>
                                End-to-End Lifecycle
                            </span>
                            <span className="bg-primary-green/15 text-primary-green font-semibold px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full border border-primary-green/30 opacity-0 translate-y-5 animate-fadeUp transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(68,140,116,0.2)] text-xs sm:text-sm"
                                style={{ animationDelay: '0.7s' }}>
                                AI + Data-Driven
                            </span>
                            <span className="bg-primary-green/15 text-primary-green font-semibold px-3 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-full border border-primary-green/30 opacity-0 translate-y-5 animate-fadeUp transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(68,140,116,0.2)] text-xs sm:text-sm"
                                style={{ animationDelay: '0.8s' }}>
                                Built for Developers & Funds
                            </span>
                        </div>

                        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start">
                            <button className="bg-gradient-to-br from-primary-green to-success-light border-none px-6 sm:px-8 lg:px-9 py-3 sm:py-3.5 font-semibold rounded-lg transition-all duration-300 relative overflow-hidden opacity-0 translate-y-5 animate-fadeUp shadow-[0_4px_15px_rgba(68,140,116,0.3)] hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(68,140,116,0.4)] text-sm sm:text-base w-full sm:w-auto
                before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:transition-all before:duration-500 hover:before:left-full"
                                style={{ animationDelay: '1s' }}>
                                Book Strategy Session
                            </button>
                            <button className="px-6 sm:px-8 lg:px-9 py-3 sm:py-3.5 font-semibold rounded-lg transition-all duration-300 relative overflow-hidden opacity-0 translate-y-5 animate-fadeUp border border-white/30 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(255,255,255,0.1)] text-sm sm:text-base w-full sm:w-auto
                before:content-[''] before:absolute before:top-0 before:-left-full before:w-full before:h-full before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent before:transition-all before:duration-500 hover:before:left-full"
                                style={{ animationDelay: '1.1s' }}>
                                Download IDM Deck (PDF)
                            </button>
                        </div>
                    </div>

                    <div className="hidden lg:flex justify-center items-center">
                        <FloatingOrb />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

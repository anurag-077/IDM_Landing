import HeroAnimation from '../hero/HeroAnimation';
import FloatingOrb from '../hero/FloatingOrb';

const HeroSection = () => {
    return (
        <section id="hero" className="section-dark hero-section">
            <HeroAnimation />

            <div className="container position-relative" style={{ zIndex: 1 }}>
                <div className="row align-items-center gy-4 py-4 py-lg-5">
                    <div className="col-lg-6 text-center text-lg-start">
                        <h1
                            className="section-heading text-gradient fade-up mb-3 mb-lg-4"
                            style={{ animationDelay: '0.2s', fontSize: 'clamp(2.4rem, 5vw, 3.6rem)' }}
                        >
                            AI-Powered Integrated Development Management
                        </h1>

                        <p
                            className="lead section-lead fade-up mb-3 mb-lg-4"
                            style={{ animationDelay: '0.4s', fontSize: 'clamp(1rem, 2vw, 1.15rem)' }}
                        >
                            SigmaValue manages the complete project lifecycle — from land sourcing and feasibility to funding, design, construction, sales, and asset management.
                        </p>

                        <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start mb-3 mb-lg-4">
                            <span className="tag-pill fade-up" style={{ animationDelay: '0.6s' }}>
                                End-to-End Lifecycle
                            </span>
                            <span className="tag-pill fade-up" style={{ animationDelay: '0.7s' }}>
                                AI + Data-Driven
                            </span>
                            <span className="tag-pill fade-up" style={{ animationDelay: '0.8s' }}>
                                Built for Developers & Funds
                            </span>
                        </div>

                        <div className="d-flex flex-column flex-sm-row flex-wrap gap-3 justify-content-center justify-content-lg-start">
                            <button
                                className="btn btn-gradient btn-animated fade-up px-4 py-3 fw-semibold"
                                style={{ animationDelay: '1s' }}
                            >
                                Book Strategy Session
                            </button>
                            <button
                                className="btn btn-outline-glow btn-animated fade-up px-4 py-3 fw-semibold"
                                style={{ animationDelay: '1.1s' }}
                            >
                                Download IDM Deck (PDF)
                            </button>
                        </div>
                    </div>

                    <div className="col-lg-6 d-none d-lg-flex justify-content-center">
                        <FloatingOrb />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;

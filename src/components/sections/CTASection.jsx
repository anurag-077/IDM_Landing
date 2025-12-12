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
        <section id="cta" className="section-dark cta-section py-5 py-lg-0">
            <div className="container text-center d-flex flex-column justify-content-center">
                <h2 ref={titleRef} className="section-heading fw-bold mb-2 mb-lg-3 reveal" style={{ fontSize: 'clamp(1.9rem, 4vw, 2.7rem)' }}>
                    Ready to Build an AI-Powered Integrated Development Management Stack?
                </h2>
                <p ref={textRef} className="lead section-lead reveal mb-3 mb-lg-4" style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)' }}>
                    Book a strategy session with SigmaValue to align your land sourcing, feasibility, funding, development, and asset management workflows.
                </p>

                <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 cta-buttons">
                    <button className="btn btn-gradient btn-animated fw-semibold px-4 py-3">
                        Book Strategy Session
                    </button>
                    <button className="btn btn-outline-glow btn-animated fw-semibold px-4 py-3">
                        Download IDM Deck (PDF)
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;

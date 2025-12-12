import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { lifecycleData } from '../../data/lifecycleData';
import StageItem from '../lifecycle/StageItem';
import LifecycleDetails from '../lifecycle/LifecycleDetails';

const LifecycleSection = () => {
    const [activeStage, setActiveStage] = useState(0);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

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
        if (subtitleRef.current) observer.observe(subtitleRef.current);

        return () => observer.disconnect();
    }, []);

    const handleStageChange = (newIndex) => {
        if (newIndex === activeStage || isTransitioning) return;

        setIsTransitioning(true);
        const detailsElement = document.getElementById('lifecycle-details');
        if (detailsElement) {
            detailsElement.style.opacity = '0';
            detailsElement.style.transform = 'translateY(30px) scale(0.95)';
        }

        setTimeout(() => {
            setActiveStage(newIndex);
            setTimeout(() => {
                if (detailsElement) {
                    detailsElement.style.opacity = '1';
                    detailsElement.style.transform = 'translateY(0) scale(1)';
                }
                setIsTransitioning(false);
            }, 50);
        }, 300);
    };

    const handlePrev = () => {
        const newIndex = (activeStage - 1 + lifecycleData.length) % lifecycleData.length;
        handleStageChange(newIndex);
    };

    const handleNext = () => {
        const newIndex = (activeStage + 1) % lifecycleData.length;
        handleStageChange(newIndex);
    };

    return (
        <section id="lifecycle" className="section-solid lifecycle-section py-5 py-lg-0">
            <div className="container-fluid px-3 px-lg-5">
                <div className="text-center mb-4 mb-lg-5">
                    <h2 ref={titleRef} className="section-heading fw-bold mb-2 reveal" style={{ fontSize: 'clamp(1.8rem, 4vw, 2.6rem)' }}>The Complete 10-Stage Development Lifecycle</h2>
                    <p ref={subtitleRef} className="section-lead lead mx-auto reveal" style={{ maxWidth: '960px', fontSize: 'clamp(0.95rem, 1.8vw, 1.05rem)' }}>This page highlights SigmaValue's complete project lifecycle offering — from land sourcing to asset management — and how each stage is powered by SigmaValue products across analytics, automation, and AI.</p>
                </div>

                {/* Desktop / tablet layout */}
                <div className="d-none d-md-block">
                    <div className="position-relative mb-4">
                        <div className="lifecycle-track" />
                        <div className="d-flex justify-content-between flex-wrap justify-content-md-center gap-3 position-relative z-2">
                            {lifecycleData.map((stage, index) => (
                                <StageItem key={index} stage={stage} index={index} isActive={activeStage === index} onClick={() => handleStageChange(index)} />
                            ))}
                        </div>
                    </div>

                    <div className="position-relative d-flex align-items-center justify-content-center mt-4 lifecycle-details-wrapper">
                        <button onClick={handlePrev} className="lifecycle-nav position-absolute start-0 top-50 translate-middle-y d-flex align-items-center justify-content-center">
                            <ChevronLeft size={24} />
                        </button>

                        <div id="lifecycle-details" className="w-100 d-flex justify-content-center transition-all" style={{ transform: 'translateY(0) scale(1)', opacity: 1 }}>
                            <LifecycleDetails stage={lifecycleData[activeStage]} stageIndex={activeStage} totalStages={lifecycleData.length} />
                        </div>

                        <button onClick={handleNext} className="lifecycle-nav position-absolute end-0 top-50 translate-middle-y d-flex align-items-center justify-content-center">
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                {/* Mobile layout: details under each stage */}
                <div className="d-md-none">
                    {lifecycleData.map((stage, index) => (
                        <div key={index} className="mb-4">
                            <StageItem stage={stage} index={index} isActive={activeStage === index} onClick={() => handleStageChange(index)} />
                            {activeStage === index && (
                                <div className="mt-3">
                                    <LifecycleDetails stage={stage} stageIndex={index} totalStages={lifecycleData.length} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LifecycleSection;

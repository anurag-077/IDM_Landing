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
        <section id="lifecycle" className="min-h-screen flex items-center relative overflow-hidden bg-[rgba(18,21,25,0.8)] py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-8">
                    <h2 ref={titleRef} className="text-4xl lg:text-5xl font-bold mb-6 opacity-0 translate-y-8">The Complete 10-Stage Development Lifecycle</h2>
                    <p ref={subtitleRef} className="text-lg lg:text-xl leading-relaxed opacity-90 opacity-0 translate-y-8">This page highlights SigmaValue's complete project lifecycle offering — from land sourcing to asset management — and how each stage is powered by SigmaValue products across analytics, automation, and AI.</p>
                </div>

                <div className="relative m-0">
                    <div className="relative h-[180px] mx-auto max-w-[1200px] max-md:h-auto">
                        <div className="absolute top-1/2 left-[50px] right-[50px] h-0.5 bg-gradient-to-r from-transparent via-primary-green to-transparent -translate-y-1/2 opacity-50 max-md:hidden" />

                        <div className="flex justify-between relative z-[2] h-full items-center max-md:flex-wrap max-md:justify-center max-md:gap-6">
                            {lifecycleData.map((stage, index) => (
                                <StageItem key={index} stage={stage} index={index} isActive={activeStage === index} onClick={() => handleStageChange(index)} />
                            ))}
                        </div>
                    </div>

                    <div className="relative flex items-center justify-center mt-8 min-h-[400px]">
                        <div onClick={handlePrev} className="absolute top-1/2 left-[50px] -translate-y-1/2 w-[60px] h-[60px] bg-[rgba(30,35,40,0.8)] border-2 border-primary-green/40 rounded-full flex items-center justify-center text-primary-green text-2xl cursor-pointer transition-all duration-300 z-20 shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:bg-primary-green/20 hover:text-white hover:scale-110 hover:shadow-[0_8px_25px_rgba(68,140,116,0.4)] max-md:left-[15px] max-md:w-[45px] max-md:h-[45px] max-md:text-xl">
                            <ChevronLeft size={24} />
                        </div>

                        <div id="lifecycle-details" className="transition-all duration-500 opacity-100 max-md:mx-4" style={{ transform: 'translateY(0) scale(1)' }}>
                            <LifecycleDetails stage={lifecycleData[activeStage]} stageIndex={activeStage} totalStages={lifecycleData.length} />
                        </div>

                        <div onClick={handleNext} className="absolute top-1/2 right-[50px] -translate-y-1/2 w-[60px] h-[60px] bg-[rgba(30,35,40,0.8)] border-2 border-primary-green/40 rounded-full flex items-center justify-center text-primary-green text-2xl cursor-pointer transition-all duration-300 z-20 shadow-[0_5px_15px_rgba(0,0,0,0.3)] hover:bg-primary-green/20 hover:text-white hover:scale-110 hover:shadow-[0_8px_25px_rgba(68,140,116,0.4)] max-md:right-[15px] max-md:w-[45px] max-md:h-[45px] max-md:text-xl">
                            <ChevronRight size={24} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LifecycleSection;

import { useState, useEffect } from 'react';

const ScrollIndicator = () => {
    const [activeSection, setActiveSection] = useState('hero');

    const sections = [
        { id: 'hero', label: 'Hero' },
        { id: 'intro', label: 'Intro' },
        { id: 'lifecycle', label: 'Lifecycle' },
        { id: 'cta', label: 'CTA' }
    ];

    useEffect(() => {
        const handleScroll = () => {
            const sectionElements = sections.map(s => document.getElementById(s.id));

            for (let i = sectionElements.length - 1; i >= 0; i--) {
                const section = sectionElements[i];
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= 200) {
                        setActiveSection(sections[i].id);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[100] flex flex-col gap-2.5 max-md:hidden">
            {sections.map((section) => (
                <div
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 relative group
            ${activeSection === section.id
                            ? 'bg-primary-green scale-[1.3] shadow-[0_0_10px_#448c74]'
                            : 'bg-white/20'
                        }`}
                >
                    <div className="absolute right-5 top-1/2 -translate-y-1/2 bg-black/80 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {section.label}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ScrollIndicator;

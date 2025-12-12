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
        <div className="scroll-indicator d-none d-md-flex">
            {sections.map((section) => (
                <div
                    key={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className={`indicator-dot ${activeSection === section.id ? 'active' : ''}`}
                >
                    <div className="indicator-label">
                        {section.label}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ScrollIndicator;

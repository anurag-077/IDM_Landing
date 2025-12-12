import { useState, useEffect } from 'react';

const HeroAnimation = () => {
    const [particles, setParticles] = useState([]);
    const [lines, setLines] = useState([]);

    useEffect(() => {
        const newParticles = Array.from({ length: 40 }, (_, i) => ({
            id: i,
            size: 2 + Math.random() * 4,
            left: Math.random() * 100,
            top: Math.random() * 100,
            duration: 15 + Math.random() * 15,
            delay: Math.random() * 10
        }));

        const newLines = Array.from({ length: 15 }, (_, i) => ({
            id: i,
            width: 80 + Math.random() * 120,
            left: Math.random() * 100,
            top: Math.random() * 100,
            angle: Math.random() * 360
        }));

        setParticles(newParticles);
        setLines(newLines);
    }, []);

    return (
        <div className="position-absolute top-0 start-0 w-100 h-100 hero-animation-layer">
            {particles.map((particle) => (
                <div
                    key={`particle-${particle.id}`}
                    className="hero-particle position-absolute"
                    style={{
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                        left: `${particle.left}%`,
                        top: `${particle.top}%`,
                        animationDuration: `${particle.duration}s`,
                        animationDelay: `${particle.delay}s`
                    }}
                />
            ))}
            {lines.map((line) => (
                <div
                    key={`line-${line.id}`}
                    className="hero-line position-absolute"
                    style={{
                        width: `${line.width}px`,
                        left: `${line.left}%`,
                        top: `${line.top}%`,
                        transform: `rotate(${line.angle}deg)`,
                        transformOrigin: 'left center'
                    }}
                />
            ))}
        </div>
    );
};

export default HeroAnimation;

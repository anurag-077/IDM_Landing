import { useState, useEffect } from 'react';

const HeroAnimation = () => {
    const [particles, setParticles] = useState([]);
    const [lines, setLines] = useState([]);

    useEffect(() => {
        // Generate particles
        const newParticles = Array.from({ length: 40 }, (_, i) => ({
            id: i,
            size: 2 + Math.random() * 4,
            left: Math.random() * 100,
            top: Math.random() * 100,
            duration: 15 + Math.random() * 15,
            delay: Math.random() * 10
        }));

        // Generate network lines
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
        <div className="absolute top-0 left-0 w-full h-full z-0">
            {particles.map((particle) => (
                <div
                    key={`particle-${particle.id}`}
                    className="absolute rounded-full bg-primary-green opacity-0 animate-particleFloat"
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
                    className="absolute h-px"
                    style={{
                        width: `${line.width}px`,
                        background: 'linear-gradient(90deg, transparent, rgba(68, 140, 116, 0.3), transparent)',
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

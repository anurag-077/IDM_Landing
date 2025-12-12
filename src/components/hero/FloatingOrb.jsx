import { Cpu } from 'lucide-react';

const FloatingOrb = () => {
    const handleClick = () => {
        const orb = document.getElementById('floating-orb');
        if (orb) {
            orb.style.animation = 'none';
            setTimeout(() => {
                orb.style.animation = 'float 6s ease-in-out infinite';
            }, 10);
        }
    };

    return (
        <div className="position-relative d-flex align-items-center justify-content-center">
            <div id="floating-orb" onClick={handleClick} className="floating-orb">
                <div className="text-center position-relative" style={{ zIndex: 2 }}>
                    <Cpu size={48} className="text-white mb-2" />
                    <div className="text-white fw-bold small">AI-Powered IDM</div>
                </div>
            </div>
        </div>
    );
};

export default FloatingOrb;

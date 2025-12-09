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
        <div className="relative h-full flex items-center justify-center">
            <div id="floating-orb" onClick={handleClick} className="w-[180px] h-[180px] bg-primary-green/10 rounded-full flex items-center justify-center border-2 border-primary-green shadow-[0_0_40px_rgba(68,140,116,0.4)] relative z-[5] animate-float cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-[0_0_60px_rgba(68,140,116,0.6)]
          before:content-[''] before:absolute before:w-[220px] before:h-[220px] before:rounded-full before:border before:border-primary-green/30 before:animate-pulse-custom
          after:content-[''] after:absolute after:w-[260px] after:h-[260px] after:rounded-full after:border after:border-primary-green/20 after:animate-pulse-custom">
                <div className="text-center z-[2]">
                    <Cpu size={48} className="text-white mb-2 transition-transform duration-300 group-hover:rotate-[15deg] mx-auto" />
                    <div className="text-white font-bold text-sm">AI-Powered IDM</div>
                </div>
            </div>
        </div>
    );
};

export default FloatingOrb;

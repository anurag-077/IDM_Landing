import { useState } from 'react';
import { getIcon } from '../../utils/icons';

const ProductOrb = ({ product, angle, radius, centerX, centerY, index }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    let tooltipPosition = {};
    const tooltipOffset = 80;

    if (angle >= 0 && angle < Math.PI / 2) {
        tooltipPosition = { bottom: `${tooltipOffset}px`, left: '50%', transform: 'translateX(-50%)' };
    } else if (angle >= Math.PI / 2 && angle < Math.PI) {
        tooltipPosition = { bottom: `${tooltipOffset}px`, left: '50%', transform: 'translateX(-50%)' };
    } else if (angle >= Math.PI && angle < 3 * Math.PI / 2) {
        tooltipPosition = { top: `${tooltipOffset}px`, left: '50%', transform: 'translateX(-50%)' };
    } else {
        tooltipPosition = { top: `${tooltipOffset}px`, left: '50%', transform: 'translateX(-50%)' };
    }

    const Icon = getIcon(product.icon);

    return (
        <div
            className="absolute w-[60px] h-[60px] bg-[rgba(30,35,40,0.9)] rounded-full flex items-center justify-center text-primary-green text-2xl border-2 border-primary-green/40 shadow-[0_0_20px_rgba(68,140,116,0.3)] transition-all duration-400 cursor-pointer z-10 animate-orbFloat hover:scale-[1.3] hover:bg-primary-green/20 hover:shadow-[0_0_40px_rgba(68,140,116,0.8)] hover:text-white hover:z-[15]"
            style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: 'translate(-50%, -50%)',
                animationDelay: `${index * 0.5}s`
            }}
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
        >
            <Icon size={24} />

            <div
                className={`absolute bg-black/90 text-white px-4 py-3 rounded-lg text-sm font-medium whitespace-nowrap border border-primary-green/30 shadow-[0_5px_15px_rgba(0,0,0,0.5)] transition-all duration-300 pointer-events-none z-20
          ${showTooltip ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2.5'}`}
                style={tooltipPosition}
            >
                <div className="font-bold mb-1">{product.name}</div>
                <div className="text-xs opacity-80">{product.fullName}</div>
                <div className="text-[0.7rem] opacity-60 mt-0.5">{product.description}</div>
            </div>
        </div>
    );
};

export default ProductOrb;

import { useState } from 'react';
import { getIcon } from '../../utils/icons';

const ProductOrb = ({ product, angle, radius, centerX, centerY, index }) => {
    const [showTooltip, setShowTooltip] = useState(false);

    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;

    // Always position tooltip above the product orb
    const tooltipOffset = 90;
    const tooltipPosition = { 
        bottom: `${tooltipOffset}px`, 
        left: '50%', 
        transform: 'translateX(-50%)' 
    };

    const Icon = getIcon(product.icon);

    return (
        <div
            className="product-orb"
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

            <div className={`orb-tooltip ${showTooltip ? 'visible' : 'hidden'}`} style={tooltipPosition}>
                <div className="fw-bold mb-1">{product.name}</div>
                <div className="small opacity-80">{product.fullName}</div>
                <div className="text-muted" style={{ fontSize: '0.75rem' }}>{product.description}</div>
            </div>
        </div>
    );
};

export default ProductOrb;

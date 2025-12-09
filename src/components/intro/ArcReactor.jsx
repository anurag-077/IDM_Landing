import { Layers } from 'lucide-react';
import { productData } from '../../data/lifecycleData';
import ProductOrb from './ProductOrb';

const ArcReactor = () => {
    const radius = 170;
    const centerX = 150;
    const centerY = 150;

    return (
        <div className="relative h-full flex items-center justify-center pr-12 max-lg:pr-0">
            <div className="relative w-[300px] h-[300px] flex items-center justify-center">
                <div className="w-[120px] h-[120px] bg-gradient-to-br from-primary-green to-success-light rounded-full relative z-[5] animate-reactorPulse shadow-[0_0_40px_rgba(68,140,116,0.6),inset_0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center border-2 border-white/30">
                    <div className="text-center text-white z-[6] p-2">
                        <Layers size={28} className="mb-2 opacity-90 mx-auto" />
                        <div className="text-xs font-bold opacity-90 leading-tight">Product<br />Ecosystem</div>
                    </div>
                </div>

                <div className="absolute w-[200px] h-[200px] border border-primary-green/40 rounded-full animate-rotate" style={{ animationDuration: '25s' }} />
                <div className="absolute w-[250px] h-[250px] border border-primary-green/40 rounded-full opacity-60 animate-rotate" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
                <div className="absolute w-[300px] h-[300px] border border-primary-green/40 rounded-full opacity-40 animate-rotate" style={{ animationDuration: '35s' }} />

                <div className="absolute w-full h-full rounded-full border-2 border-transparent border-t-primary-green animate-energyFlow opacity-0" style={{ animationDelay: '0s' }} />
                <div className="absolute w-full h-full rounded-full border-2 border-transparent border-t-primary-green animate-energyFlow opacity-0" style={{ animationDelay: '1s' }} />
                <div className="absolute w-full h-full rounded-full border-2 border-transparent border-t-primary-green animate-energyFlow opacity-0" style={{ animationDelay: '2s' }} />

                <div className="absolute w-[340px] h-[340px] rounded-full border-2 border-dashed border-primary-green/40 shadow-[0_0_15px_rgba(68,140,116,0.2)] z-[8] pointer-events-none" />

                {productData.map((product, index) => {
                    const angle = (index / productData.length) * 2 * Math.PI;
                    return (
                        <ProductOrb key={product.name} product={product} angle={angle} radius={radius} centerX={centerX} centerY={centerY} index={index} />
                    );
                })}
            </div>
        </div>
    );
};

export default ArcReactor;

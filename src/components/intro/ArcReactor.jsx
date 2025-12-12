import { Layers } from 'lucide-react';
import { productData } from '../../data/lifecycleData';
import ProductOrb from './ProductOrb';

const ArcReactor = () => {
    const radius = 160;
    const centerX = 150;
    const centerY = 160;

    return (
        <div className="d-flex align-items-center justify-content-center pe-lg-4">
            <div className="arc-reactor d-flex align-items-center justify-content-center position-relative">
                <div className="arc-core">
                    <div className="text-center text-white p-2">
                        <Layers size={28} className="mb-2 opacity-75 mx-auto" />
                        <div className="text-uppercase fw-bold small lh-sm opacity-90">Product<br />Ecosystem</div>
                    </div>
                </div>

                <div className="arc-ring ring-1" />
                <div className="arc-ring ring-2" />
                <div className="arc-ring ring-3" />

                <div className="arc-dashed" />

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

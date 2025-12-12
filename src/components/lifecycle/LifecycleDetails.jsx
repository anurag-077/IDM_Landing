import ProductCard from './ProductCard';

const LifecycleDetails = ({ stage, stageIndex, totalStages }) => {
    const progressPercent = ((stageIndex + 1) / totalStages) * 100;

    return (
        <div
            className="content-card lifecycle-details-card p-4 p-md-5 w-100"
            style={{
                maxWidth: '1400px',   // 🔥 INCREASED WIDTH HERE
                margin: '0 auto'      // keeps card centered
            }} 
        >
            <div className="mb-4">
                <h3 className="display-6 fw-bold mb-2" style={{ color: '#448c74' }}>
                    {stage.name}
                </h3>

                <p
                    className="fw-semibold mb-2"
                    style={{ color: 'rgba(255,255,255,0.8)' }}
                >
                    Powered by SigmaValue AI Products
                </p>

                <p className="mb-0" style={{ color: 'rgba(255,255,255,0.8)' }}>
                    {stage.description}
                </p>
            </div>

            {/* 🔥 Product cards will now spread properly */}
            <div className="row g-4 mt-3">
                {stage.products.map((product, index) => (
                    <div className="col-12 col-md-6 col-lg-3" key={index}>
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>

            <div className="d-flex align-items-center mt-4 pt-3 border-top border-light-subtle border-opacity-10">
                <span className="text-white-50 me-3 small">
                    Stage {stageIndex + 1} of {totalStages}
                </span>
                <div className="flex-grow-1 progress-track">
                    <div
                        className="progress-bar-custom"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>
        </div>
    );
};

export default LifecycleDetails;

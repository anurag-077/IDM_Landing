import ProductCard from './ProductCard';

const LifecycleDetails = ({ stage, stageIndex, totalStages }) => {
    const progressPercent = ((stageIndex + 1) / totalStages) * 100;

    return (
        <div className="bg-gradient-to-br from-[rgba(30,35,40,0.95)] to-[rgba(26,31,36,0.9)] rounded-[20px] p-8 border border-primary-green/30 shadow-[0_20px_40px_rgba(0,0,0,0.4),0_0_0_1px_rgba(68,140,116,0.1),inset_0_1px_0_rgba(255,255,255,0.1)] relative backdrop-blur-[10px] max-w-[900px] w-full transition-all duration-500
      before:content-[''] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-transparent before:via-primary-green before:to-transparent before:opacity-70
      after:content-[''] after:absolute after:-top-0.5 after:-left-0.5 after:-right-0.5 after:-bottom-0.5 after:bg-gradient-to-45 after:from-transparent after:via-primary-green/10 after:to-transparent after:rounded-[22px] after:z-[-1] after:opacity-100">

            <div className="mb-6">
                <h3 className="text-4xl font-bold mb-2 text-primary-green relative inline-block
          after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-[50px] after:h-0.5 after:bg-primary-green after:rounded">
                    {stage.name}
                </h3>
                <p className="text-lg opacity-80 mb-2 font-medium">Powered by SigmaValue AI Products</p>
                <p className="text-base opacity-80 leading-relaxed">{stage.description}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                {stage.products.map((product, index) => (
                    <ProductCard key={index} product={product} />
                ))}
            </div>

            <div className="flex items-center mt-6 pt-4 border-t border-white/10">
                <span className="text-sm opacity-70 mr-4">Stage {stageIndex + 1} of {totalStages}</span>
                <div className="flex-grow h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-primary-green to-success-light rounded-full transition-all duration-500"
                        style={{ width: `${progressPercent}%` }}
                    />
                </div>
            </div>
        </div>
    );
};

export default LifecycleDetails;

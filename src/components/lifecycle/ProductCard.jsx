import { getIcon } from '../../utils/icons';

const ProductCard = ({ product }) => {
    const Icon = getIcon(product.icon);

    return (
        <div className="bg-[rgba(40,45,50,0.6)] rounded-xl p-5 border border-primary-green/20 transition-all duration-300 relative overflow-hidden h-full hover:-translate-y-1.5 hover:bg-[rgba(40,45,50,0.8)] hover:border-primary-green/40 hover:shadow-[0_10px_30px_rgba(68,140,116,0.2)]
      before:content-[''] before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-primary-green before:opacity-70">
            <div className="flex items-center mb-3">
                <div className="w-[45px] h-[45px] bg-primary-green/10 rounded-lg flex items-center justify-center mr-4 border border-primary-green/30">
                    <Icon size={20} className="text-primary-green" />
                </div>
                <div>
                    <h4 className="text-lg font-semibold text-primary-green m-0">{product.name}</h4>
                    <div className="text-sm opacity-80 mt-1">{product.role}</div>
                </div>
            </div>

            <ul className="list-none p-0 m-0">
                {product.benefits.map((benefit, index) => (
                    <li key={index} className="py-1.5 border-b border-white/10 text-sm relative pl-5 last:border-b-0 before:content-['✓'] before:absolute before:left-0 before:text-primary-green before:font-bold">
                        {benefit}
                    </li>
                ))}
            </ul>

            <div className="text-xs text-primary-green font-medium mt-2 py-1.5 px-3 bg-primary-green/10 rounded-full inline-block border border-primary-green/30">
                {product.impact}
            </div>
        </div>
    );
};

export default ProductCard;

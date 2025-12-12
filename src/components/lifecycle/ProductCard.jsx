import { getIcon } from '../../utils/icons';

const ProductCard = ({ product }) => {
    const Icon = getIcon(product.icon);

    return (
        <div className="product-card h-100">
            <div className="d-flex align-items-center mb-3">
                <div className="product-icon d-flex align-items-center justify-content-center me-3">
                    <Icon size={20} color="#448c74" />
                </div>
                <div>
                    <h4 className="h6 fw-semibold m-0" style={{ color: '#448c74' }}>{product.name}</h4>
                    <div className="small opacity-75 mt-1">{product.role}</div>
                </div>
            </div>

            <ul className="benefit-list list-unstyled mb-3">
                {product.benefits.map((benefit, index) => (
                    <li key={index}>
                        {benefit}
                    </li>
                ))}
            </ul>

            <div className="impact-pill mt-2">
                {product.impact}
            </div>
        </div>
    );
};

export default ProductCard;

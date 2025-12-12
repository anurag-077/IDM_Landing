import { getIcon } from '../../utils/icons';

const FeatureCard = ({ icon, title, description }) => {
    const Icon = getIcon(icon);

    return (
        <div className="feature-card d-flex align-items-start gap-3">
            <div className="feature-icon d-flex align-items-center justify-content-center flex-shrink-0">
                <Icon size={32} className="text-success" color="#448c74" />
            </div>
            <div>
                <h3 className="h5 fw-semibold mb-1" style={{ color: '#448c74', fontSize: '1.1rem' }}>{title}</h3>
                <p className="mb-0 small" style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.9rem', lineHeight: '1.5' }}>{description}</p>
            </div>
        </div>
    );
};

export default FeatureCard;

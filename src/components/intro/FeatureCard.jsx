import { getIcon } from '../../utils/icons';

const FeatureCard = ({ icon, title, description }) => {
    const Icon = getIcon(icon);

    return (
        <div className="bg-[rgba(30,35,40,0.8)] rounded-2xl p-8 border border-primary-green/20 transition-all duration-300 relative overflow-hidden hover:-translate-y-1.5 hover:bg-[rgba(30,35,40,0.9)] hover:border-primary-green/40 hover:shadow-[0_10px_30px_rgba(68,140,116,0.2)]
      before:content-[''] before:absolute before:top-0 before:left-0 before:w-1 before:h-full before:bg-primary-green before:opacity-70">
            <div className="w-[70px] h-[70px] bg-primary-green/10 rounded-2xl flex items-center justify-center mb-6 border border-primary-green/30">
                <Icon size={32} className="text-primary-green" />
            </div>
            <h3 className="text-2xl font-semibold mb-4 text-primary-green">{title}</h3>
            <p className="text-base opacity-80 leading-relaxed">{description}</p>
        </div>
    );
};

export default FeatureCard;

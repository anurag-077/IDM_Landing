import { getIcon } from '../../utils/icons';

const StageItem = ({ stage, index, isActive, onClick }) => {
    const Icon = getIcon(stage.icon);

    return (
        <div onClick={onClick} className={`flex flex-col items-center cursor-pointer transition-all duration-400 relative w-[110px] max-md:mb-6 ${isActive ? 'active' : ''}`}>
            <div className="relative mb-5">
                <div className={`absolute top-1/2 left-1/2 w-[90px] h-[90px] rounded-full bg-primary-green blur-[15px] -translate-x-1/2 -translate-y-1/2 transition-all duration-400 z-[2] ${isActive ? 'opacity-30' : 'opacity-0 group-hover:opacity-30'}`} />

                <div className={`w-20 h-20 rounded-full bg-[rgba(30,35,40,0.9)] flex items-center justify-center text-primary-green text-3xl border-2 border-primary-green/40 shadow-[0_0_20px_rgba(68,140,116,0.3)] transition-all duration-400 relative z-[3] ${isActive ? 'scale-[1.15] bg-primary-green/20 shadow-[0_0_30px_rgba(68,140,116,0.6)] text-white' : 'hover:scale-[1.15] hover:bg-primary-green/20 hover:shadow-[0_0_30px_rgba(68,140,116,0.6)] hover:text-white'}`}>
                    <Icon size={28} />

                    <div className={`absolute -top-2 -right-2 w-7 h-7 bg-primary-green rounded-full flex items-center justify-center text-xs font-bold text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)] z-[4] transition-all duration-300 ${isActive ? 'scale-[1.2] shadow-[0_6px_15px_rgba(0,0,0,0.4)]' : 'hover:scale-[1.2] hover:shadow-[0_6px_15px_rgba(0,0,0,0.4)]'}`}>
                        {index + 1}
                    </div>
                </div>
            </div>

            <div className={`text-[0.95rem] font-semibold text-center max-w-[110px] leading-tight transition-all duration-300 ${isActive ? 'text-primary-green font-bold' : 'hover:text-primary-green hover:font-bold'}`}>
                {stage.name}
            </div>
        </div>
    );
};

export default StageItem;

import { getIcon } from '../../utils/icons';

const StageItem = ({ stage, index, isActive, onClick }) => {
    const Icon = getIcon(stage.icon);

    return (
        <div onClick={onClick} className={`stage-item text-center ${isActive ? 'active' : ''}`} role="button">
            <div className="position-relative mb-3 mx-auto">
                <div className="stage-glow"></div>
                <div className="stage-icon-wrap d-flex align-items-center justify-content-center mx-auto">
                    <Icon size={28} />
                    <div className="stage-number">{index + 1}</div>
                </div>
            </div>
            <div className="stage-title">{stage.name}</div>
        </div>
    );
};

export default StageItem;

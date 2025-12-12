import { useState, useEffect } from 'react';

const LoadingScreen = () => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    if (!visible) return null;

    return (
        <div className="loading-screen" style={{ opacity: visible ? 1 : 0, visibility: visible ? 'visible' : 'hidden' }}>
            <div className="spinner-outer">
                <div className="spinner-inner"></div>
            </div>
        </div>
    );
};

export default LoadingScreen;

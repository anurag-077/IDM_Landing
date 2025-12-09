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
        <div className="fixed top-0 left-0 w-full h-full bg-dark-bg flex justify-center items-center z-[9999] transition-opacity duration-500"
            style={{ opacity: visible ? 1 : 0, visibility: visible ? 'visible' : 'hidden' }}>
            <div className="relative w-20 h-20 border-[3px] border-transparent border-t-primary-green rounded-full animate-spin">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60px] h-[60px] border-2 border-transparent border-b-success-light rounded-full animate-spin"
                    style={{ animationDuration: '0.8s', animationDirection: 'reverse' }}>
                </div>
            </div>
        </div>
    );
};

export default LoadingScreen;

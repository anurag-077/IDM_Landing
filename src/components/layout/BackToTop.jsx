import { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

const BackToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 500);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div onClick={scrollToTop} className={`fixed bottom-8 right-8 w-[50px] h-[50px] bg-primary-green rounded-full flex justify-center items-center text-white text-xl cursor-pointer z-[99] shadow-[0_4px_15px_rgba(68,140,116,0.4)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(68,140,116,0.6)] ${visible ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
            <ChevronUp size={24} />
        </div>
    );
};

export default BackToTop;

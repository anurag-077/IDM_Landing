import LoadingScreen from './components/layout/LoadingScreen';
import ScrollIndicator from './components/layout/ScrollIndicator';
import BackToTop from './components/layout/BackToTop';
import HeroSection from './components/sections/HeroSection';
import IntroSection from './components/sections/IntroSection';
import LifecycleSection from './components/sections/LifecycleSection';
import CTASection from './components/sections/CTASection';

function App() {
    return (
        <>
            <LoadingScreen />
            <ScrollIndicator />
            <BackToTop />

            <HeroSection />
            <IntroSection />
            <LifecycleSection />
            <CTASection />
        </>
    );
}

export default App;

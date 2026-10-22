import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { initLenis, scrollToTarget } from '../lib/lenis';

const ScrollToTop = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        initLenis();
    }, []);

    useEffect(() => {
        scrollToTarget(0, { immediate: true });
    }, [pathname]);

    return null;
};

export default ScrollToTop;

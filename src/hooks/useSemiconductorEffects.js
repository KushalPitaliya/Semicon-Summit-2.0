import { useEffect } from 'react';

/**
 * Subtle tactile feedback hook (kept exported for compatibility).
 * Deliberately minimal — avoids distracting full-screen click flashes.
 */
export const useCircuitRipple = () => {
    // Tactile feedback is handled natively via CSS :active scale transitions
};

/**
 * Custom hook for subtle cursor-following highlight
 */
export const useCircuitGlow = (ref) => {
    useEffect(() => {
        if (!ref.current) return;

        const element = ref.current;

        const handleMouseMove = (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            element.style.setProperty('--glow-x', `${x}px`);
            element.style.setProperty('--glow-y', `${y}px`);
        };

        element.addEventListener('mousemove', handleMouseMove, { passive: true });

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
        };
    }, [ref]);
};

export const useDataFlow = () => {};

export default useCircuitRipple;

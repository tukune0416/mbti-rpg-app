import { useCallback } from 'react';

export const useSE = () => {
    const playSelect = useCallback(() => {
        const audio = new Audio('/assets/bgm/se_select.mp3');
        audio.volume = 0.5;
        audio.play().catch(e => console.error("SE play failed", e));
    }, []);

    return { playSelect };
};

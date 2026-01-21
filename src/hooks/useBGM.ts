import { useEffect, useRef } from 'react';

type BGMTrack = 'op' | 'stage1' | 'stage2' | 'stage3' | 'stage4' | 'result' | 'none';

export const useBGM = (track: BGMTrack, volume: number = 0.5) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const currentTrackRef = useRef<BGMTrack>('none');

    // Track Change Effect
    useEffect(() => {
        if (currentTrackRef.current === track) return; // No change

        // Stop current
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }

        if (track === 'none') {
            currentTrackRef.current = 'none';
            return;
        }

        // Map track to file
        const src = `/assets/bgm/${track}.mp3`;

        const audio = new Audio(src);
        audio.loop = true;
        audio.volume = volume; // Set initial volume

        // Interaction policy might block auto-play
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Auto-play prevented:", error);
            });
        }

        audioRef.current = audio;
        currentTrackRef.current = track;

        return () => {
            audio.pause();
        };
    }, [track]); // Remove volume from dependencies to prevent restart

    // Volume Change Effect
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = volume;
        }
    }, [volume]);
};

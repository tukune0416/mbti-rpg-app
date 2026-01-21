import { useEffect, useRef } from 'react';

type BGMTrack = 'op' | 'stage1' | 'stage2' | 'stage3' | 'stage4' | 'result' | 'none';

export const useBGM = (track: BGMTrack, volume: number = 0.5) => {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const currentTrackRef = useRef<BGMTrack>('none');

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
        // Assumes files are in /assets/bgm/
        const src = `/assets/bgm/${track}.mp3`;

        const audio = new Audio(src);
        audio.loop = true;
        audio.volume = volume;

        // Interaction policy might block auto-play, so we try/catch
        const playPromise = audio.play();
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log("Auto-play prevented (waiting for interaction):", error);
            });
        }

        audioRef.current = audio;
        currentTrackRef.current = track;

        return () => {
            audio.pause();
        };
    }, [track, volume]);

    // Optional global volume control or mute toggle could go here
};

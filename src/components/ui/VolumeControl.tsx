import React, { useState } from 'react';

interface VolumeControlProps {
    volume: number;
    onVolumeChange: (vol: number) => void;
}

export const VolumeControl: React.FC<VolumeControlProps> = ({ volume, onVolumeChange }) => {
    const [isMuted, setIsMuted] = useState(false);
    const [prevVolume, setPrevVolume] = useState(volume);
    const [accordionOpen, setAccordionOpen] = useState(false);

    const handleToggleMute = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (isMuted) {
            setIsMuted(false);
            onVolumeChange(prevVolume);
        } else {
            setPrevVolume(volume);
            setIsMuted(true);
            onVolumeChange(0);
        }
    };

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = parseFloat(e.target.value);
        onVolumeChange(val);
        if (val > 0) setIsMuted(false);
    };

    return (
        <div
            onMouseEnter={() => setAccordionOpen(true)}
            onMouseLeave={() => setAccordionOpen(false)}
            style={{
                position: 'absolute',
                top: '120px', // Moved lower
                right: '20px',
                zIndex: 1000,
                background: 'rgba(0,0,0,0.6)',
                padding: '10px',
                borderRadius: '30px', // Pill shape
                border: '1px solid #555',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                transition: 'all 0.3s ease',
                width: accordionOpen ? '150px' : '40px', // Animate width
                overflow: 'hidden'
            }}
        >
            <button
                onClick={handleToggleMute}
                style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: '24px'
                }}
                title={isMuted ? "Unmute" : "Mute"}
            >
                {isMuted || volume === 0 ? '🔇' : '🔊'}
            </button>

            {/* Slider container with transition */}
            <div style={{
                opacity: accordionOpen ? 1 : 0,
                width: accordionOpen ? '100px' : '0px',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center'
            }}>
                <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleSliderChange}
                    style={{
                        width: '90px',
                        accentColor: '#ffcc00',
                        cursor: 'pointer'
                    }}
                />
            </div>
        </div>
    );
};

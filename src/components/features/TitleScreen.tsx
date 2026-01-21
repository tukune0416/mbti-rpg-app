import React, { useEffect, useState } from 'react';

interface TitleScreenProps {
    onStart: () => void;
    onOpenZukan?: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, onOpenZukan }) => {
    // Initialize from localStorage or default to 1234
    const [clickCount, setClickCount] = useState(() => {
        const saved = localStorage.getItem('mbti_rpg_adventure_count');
        return saved ? parseInt(saved, 10) : 1234;
    });

    // The user is the *next* traveler (current count + 1)
    const nextTravelerNum = clickCount + 1;

    const handleStart = () => {
        // Increment and save
        const newCount = clickCount + 1;
        setClickCount(newCount);
        localStorage.setItem('mbti_rpg_adventure_count', newCount.toString());

        // Proceed to game
        onStart();
    };

    return (
        <div style={{
            width: '100vw', height: '100vh', overflow: 'hidden', position: 'relative',
            background: 'black', color: 'white'
        }}>

            {/* Background Image with Animation */}
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                backgroundImage: 'url(/assets/title_jobs_collage.png)',
                backgroundSize: 'cover', backgroundPosition: 'center',
                animation: 'kenburns 20s ease-in-out infinite alternate',
                opacity: 0.6
            }} />

            {/* Content Layer */}
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
                zIndex: 10, backdropFilter: 'blur(2px)' // Slight blur for readability
            }}>

                {/* Floating Characters Decor */}
                <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none' }}>
                    <img src="/assets/job_istj.png" style={{ position: 'absolute', top: '15%', left: '10%', height: '150px', animation: 'float 6s ease-in-out infinite' }} />
                    <img src="/assets/job_enfp.png" style={{ position: 'absolute', top: '20%', right: '10%', height: '150px', animation: 'float 7s ease-in-out infinite 1s' }} />
                    <img src="/assets/job_intj.png" style={{ position: 'absolute', bottom: '20%', left: '15%', height: '150px', animation: 'float 5s ease-in-out infinite 0.5s' }} />
                    <img src="/assets/job_entp.png" style={{ position: 'absolute', bottom: '25%', right: '15%', height: '150px', animation: 'float 8s ease-in-out infinite 1.5s' }} />
                </div>

                {/* Main Logo */}
                <div style={{
                    marginBottom: '40px',
                    position: 'relative',
                    animation: 'fadeInUp 1.5s ease-out, breathe 3s ease-in-out infinite'
                }}>
                    <img
                        src="/assets/title_logo_v2.png"
                        alt="MBTI RPG"
                        style={{
                            width: '600px',
                            maxWidth: '90vw',
                            // mix-blend-mode removed - using transparent PNG
                            filter: 'drop-shadow(0 0 20px rgba(255, 215, 0, 0.6))',
                            borderRadius: '0px' // Removed radius for cutout shape
                        }}
                    />
                    {/* Shine Effect Overlay */}
                    <div style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                        background: 'linear-gradient(120deg, transparent 40%, rgba(255,255,255,0.4) 50%, transparent 60%)',
                        backgroundSize: '200% 100%',
                        animation: 'shine 4s infinite linear',
                        pointerEvents: 'none',
                        borderRadius: '20px'
                    }} />
                </div>

                <div style={{ height: '20px' }} /> {/* Spacer */}

                <button
                    onClick={handleStart}
                    style={{
                        fontSize: '2rem', padding: '15px 60px', borderRadius: '50px',
                        background: 'linear-gradient(to right, #ffcc00, #ff8800)',
                        border: '4px solid white', color: '#2d1b2e', fontWeight: 'bold',
                        cursor: 'pointer', boxShadow: '0 0 30px rgba(255, 204, 0, 0.6)',
                        animation: 'pulseBtn 2s infinite, fadeInUp 1.5s ease-out 1.0s forwards',
                        opacity: 0, transition: 'transform 0.2s'
                    }}
                    onMouseDown={e => e.currentTarget.style.transform = 'scale(0.95)'}
                    onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                    旅をはじめる
                </button>

                {/* Zukan Button */}
                <button
                    onClick={onOpenZukan}
                    style={{
                        position: 'absolute', top: '20px', right: '20px',
                        fontSize: '1rem', padding: '10px 20px', borderRadius: '4px',
                        background: 'rgba(255, 255, 255, 0.2)', border: '2px solid white', color: '#fff',
                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                    }}
                >
                    <span style={{ fontSize: '1.5rem' }}>📖</span> 役職図鑑
                </button>

                <div style={{
                    marginTop: '60px', fontSize: '1.2rem', color: '#ccc',
                    animation: 'fadeInUp 2s ease-out 1.5s forwards', opacity: 0
                }}>
                    あなたは <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.5rem' }}>{nextTravelerNum.toLocaleString()}</span> 人目の旅人です
                </div>

            </div>

            <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        @keyframes breathe {
          0%, 100% { transform: scale(1); filter: drop-shadow(0 0 20px rgba(255, 215, 0, 0.6)); }
          50% { transform: scale(1.05); filter: drop-shadow(0 0 40px rgba(255, 215, 0, 0.8)); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(2deg); }
        }
        @keyframes shine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseBtn {
          0% { box-shadow: 0 0 30px rgba(255, 204, 0, 0.6); }
          50% { box-shadow: 0 0 50px rgba(255, 204, 0, 0.9); }
          100% { box-shadow: 0 0 30px rgba(255, 204, 0, 0.6); }
        }
      `}</style>
        </div>
    );
};

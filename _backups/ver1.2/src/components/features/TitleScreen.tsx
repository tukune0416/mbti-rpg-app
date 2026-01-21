import React, { useEffect, useState } from 'react';

interface TitleScreenProps {
    onStart: () => void;
    onOpenZukan?: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, onOpenZukan }) => {
    const [travelers, setTravelers] = useState(1234);

    useEffect(() => {
        // Simulate a live counter effect
        const interval = setInterval(() => {
            setTravelers(prev => prev + Math.floor(Math.random() * 2));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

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

                <h1 style={{
                    fontSize: '4rem', color: '#ffcc00', textShadow: '0 0 20px #ffaa00',
                    fontFamily: 'serif', marginBottom: '20px',
                    animation: 'fadeInUp 1.5s ease-out'
                }}>
                    MBTI RPG
                </h1>

                <p style={{
                    fontSize: '1.5rem', marginBottom: '40px', letterSpacing: '4px',
                    animation: 'fadeInUp 1.5s ease-out 0.5s forwards', opacity: 0
                }}>
                    - 異世界転生診断 -
                </p>

                <button
                    onClick={onStart}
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
                    animation: 'fadeIn 2s ease-out 2s forwards', opacity: 0
                }}>
                    これまでに旅立った冒険者: <span style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.5rem' }}>{travelers.toLocaleString()}</span> 人
                </div>

            </div>

            <style>{`
        @keyframes kenburns {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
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

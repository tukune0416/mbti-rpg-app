import React from 'react';

export const LoadingScreen: React.FC = () => {
    return (
        <div className="rpg-window" style={{
            height: '100vh', display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center', gap: '2rem'
        }}>
            <div style={{ position: 'relative' }}>
                <img
                    src="/assets/char_umako_hero_normal.png"
                    alt="Loading..."
                    style={{
                        height: '300px',
                        imageRendering: 'pixelated',
                        animation: 'bounce 2s infinite'
                    }}
                />
            </div>

            <div style={{
                background: 'rgba(0,0,0,0.8)', padding: '20px',
                border: '2px solid white', borderRadius: '8px',
                textAlign: 'center'
            }}>
                <h2 style={{ fontSize: '1.5rem', margin: 0, animation: 'pulse 1.5s infinite' }}>
                    あなたの回答を元にジョブを確定しています…
                </h2>
            </div>

            <style>{`
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes pulse {
                    0% { opacity: 0.6; }
                    50% { opacity: 1; }
                    100% { opacity: 0.6; }
                }
            `}</style>
        </div>
    );
};

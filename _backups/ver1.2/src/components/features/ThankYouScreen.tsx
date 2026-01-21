import React from 'react';


interface ThankYouScreenProps {
    onReturnToTitle: () => void;
}

export const ThankYouScreen: React.FC<ThankYouScreenProps> = ({ onReturnToTitle }) => {
    return (
        <div style={{
            width: '100%', minHeight: '100vh',
            backgroundImage: 'url(/assets/princess_unmasked.png)',
            backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start',
            color: 'white', textShadow: '2px 2px 4px black', padding: '40px 20px',
            position: 'relative', overflowY: 'auto'
        }}>
            <div style={{
                position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                background: 'rgba(0,0,0,0.6)'
            }} />

            <div style={{ zIndex: 1, maxWidth: '800px', width: '100%', textAlign: 'center' }}>
                <h1 style={{ fontFamily: 'var(--font-header)', fontSize: '3rem', color: '#ffcc00', marginBottom: '10px' }}>
                    Thank You For Playing!
                </h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '40px' }}>あなたの旅は、現実世界でも続きます。</p>

                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px',
                    animation: 'fadeIn 2s ease-out 1s forwards',
                    marginTop: '40px'
                }}>
                    <img src="/assets/princess_unmasked.png" alt="Princess Unmasked"
                        style={{ height: '200px', objectFit: 'contain', border: '2px solid white', borderRadius: '50%' }} />
                    <div style={{ textAlign: 'left', maxWidth: '400px' }}>
                        <p style={{ fontFamily: 'var(--font-header)', fontSize: '1.2rem' }}>「あなたの選択した道が、輝かしいものでありますように。」</p>
                    </div>
                </div>



                <button
                    onClick={onReturnToTitle}
                    style={{
                        marginTop: '40px', padding: '15px 40px', fontSize: '1.2rem',
                        background: 'transparent', border: '2px solid white', color: 'white',
                        cursor: 'pointer', transition: 'background 0.3s'
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                    タイトルへ戻る
                </button>
            </div>
        </div>
    );
};

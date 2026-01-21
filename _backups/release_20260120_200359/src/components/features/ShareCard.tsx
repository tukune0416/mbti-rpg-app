import { forwardRef } from 'react';
import type { Job, Stats } from '../../types';

interface ShareCardProps {
    job: Job & { finalStats: Stats, baseStats: Stats, bonusStats: Stats };
    isRare?: boolean;
}

// ForwardRef is needed for html2canvas to capture this specific element
export const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(({ job, isRare = false }, ref) => {
    return (
        <div ref={ref} style={{
            width: '630px', // Standard Card Ratio scaled up
            height: '880px',
            background: isRare
                ? 'linear-gradient(135deg, #ff00cc 0%, #3333ff 25%, #00ffff 50%, #33ff33 75%, #ffff00 100%)' // Rainbow for Rare
                : 'linear-gradient(135deg, #b8860b 0%, #ffd700 20%, #ffdf00 40%, #daa520 60%, #b8860b 100%)', // Gold Texture
            padding: '25px',
            boxSizing: 'border-box',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            fontFamily: '"Zen Maru Gothic", sans-serif',
            color: '#333',
            boxShadow: '0 0 20px rgba(0,0,0,0.5)'
        }}>
            {/* Holographic Overlay for Rare */}
            {isRare && (
                <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.3) 0px, transparent 10px, rgba(255,255,255,0.3) 20px), linear-gradient(to bottom, rgba(255,255,255,0.4), transparent)',
                    mixBlendMode: 'overlay',
                    pointerEvents: 'none',
                    zIndex: 10
                }} />
            )}

            {/* Inner Border / Bevel */}
            <div style={{
                flex: 1,
                background: '#fdf5e6', // Parchment-like background
                border: isRare ? '8px solid #fff' : '8px solid #8b4513',
                borderRadius: '8px',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                zIndex: 1
            }}>
                {/* Header: [MBTI] Name */}
                <div style={{
                    background: isRare ? 'linear-gradient(to right, #ff00cc, #3333ff)' : 'linear-gradient(to bottom, #d4af37, #cd853f)',
                    padding: '8px 20px',
                    borderBottom: '4px solid #8b4513',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}>
                    <span style={{
                        fontFamily: '"Press Start 2P", cursive',
                        fontSize: '24px',
                        fontWeight: 'bold',
                        color: '#333'
                    }}>[{job.code}]</span>
                    <span style={{
                        fontFamily: '"DotGothic16", sans-serif',
                        fontSize: '32px',
                        fontWeight: 'bold',
                        color: '#fff',
                        textShadow: '2px 2px 0 #000'
                    }}>{job.title}</span>
                </div>

                {/* Main Image Area */}
                <div style={{
                    margin: '20px auto 10px',
                    width: '480px',
                    height: '480px',
                    border: '5px solid #2f4f4f',
                    background: '#fff',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    overflow: 'hidden',
                    boxShadow: 'inset 0 0 20px rgba(0,0,0,0.3)',
                    position: 'relative'
                }}>
                    {/* Rare Sparkle Overlay inside image */}
                    {isRare && (
                        <div style={{
                            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                            background: 'radial-gradient(circle, rgba(255,255,255,0.6) 10%, transparent 10.5%)',
                            backgroundSize: '50px 50px',
                            backgroundPosition: '0 0',
                            mixBlendMode: 'overlay',
                            pointerEvents: 'none'
                        }} />
                    )}
                    <img
                        src={job.image}
                        alt={job.title}
                        crossOrigin="anonymous"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain'
                        }}
                    />
                </div>

                {/* Bottom Area: Stats & Desc */}
                <div style={{
                    flex: 1,
                    margin: '15px 20px 20px',
                    background: '#faebd7',
                    border: '3px solid #cd853f',
                    borderRadius: '4px',
                    padding: '10px',
                    display: 'flex',
                    gap: '15px'
                }}>
                    {/* Left Column: Radar Chart + Stats Bars */}
                    <div style={{ width: '150px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px' }}>

                        {/* Radar Chart */}
                        <div style={{ width: '130px', height: '130px', position: 'relative' }}>
                            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
                                {/* Background Pentagons */}
                                {[1, 2, 3, 4, 5].map(r => (
                                    <polygon key={r} points={
                                        Array.from({ length: 5 }).map((_, i) => {
                                            const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                            const rad = (r / 5) * 30;
                                            return `${50 + rad * Math.cos(angle)},${50 + rad * Math.sin(angle)}`;
                                        }).join(' ')
                                    } fill="none" stroke="#bbb" strokeWidth="0.5" />
                                ))}
                                {/* Stats Polygon */}
                                <polygon points={
                                    ['STR', 'INT', 'DEX', 'MND', 'CHA'].map((key, i) => {
                                        const val = job.finalStats[key as keyof Stats];
                                        const rad = (val / 5) * 30;
                                        const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                        return `${50 + rad * Math.cos(angle)},${50 + rad * Math.sin(angle)}`;
                                    }).join(' ')
                                } fill="rgba(68, 136, 255, 0.4)" stroke="#0077cc" strokeWidth="2" />

                                {/* Labels */}
                                {['STR', 'INT', 'DEX', 'MND', 'CHA'].map((label, i) => {
                                    const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
                                    const x = 50 + 44 * Math.cos(angle);
                                    const y = 50 + 44 * Math.sin(angle) + 4;
                                    return (
                                        <text key={i} x={x} y={y} fill="#444" fontSize="9" textAnchor="middle" fontWeight="bold">
                                            {label}
                                        </text>
                                    );
                                })}
                            </svg>
                        </div>

                        {/* Mini Stat Bars */}
                        <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                            {['STR', 'INT', 'DEX', 'MND', 'CHA'].map((key) => {
                                const val = job.finalStats[key as keyof Stats];
                                return (
                                    <div key={key} style={{ display: 'flex', alignItems: 'center', fontSize: '10px' }}>
                                        <span style={{ width: '25px', color: '#555', fontWeight: 'bold' }}>{key}</span>
                                        <div style={{ flex: 1, height: '4px', background: '#ccc', margin: '0 3px', borderRadius: '2px' }}>
                                            <div style={{
                                                width: `${(val / 5) * 100}%`,
                                                height: '100%',
                                                background: '#0077cc',
                                                borderRadius: '2px'
                                            }} />
                                        </div>
                                        <span style={{ width: '20px', textAlign: 'right', color: '#333' }}>{val.toFixed(1)}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Desc Text & Skills (TCG Style) */}
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        {/* Story Text */}
                        <div style={{ fontSize: '13px', lineHeight: '1.4', fontStyle: 'italic', color: '#555', marginBottom: '10px' }}>
                            {job.rpgProfile.story}
                        </div>

                        {/* Skills Section - TCG Style */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {/* Passive Skill */}
                            <div style={{
                                border: '1px solid #8b4513',
                                background: '#fff8dc',
                                borderRadius: '4px',
                                padding: '6px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
                                    <span style={{
                                        background: '#daa520', color: '#fff', fontSize: '10px',
                                        padding: '1px 4px', borderRadius: '3px', fontWeight: 'bold'
                                    }}>PASSIVE</span>
                                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#8b4513' }}>
                                        {job.rpgProfile.passiveSkill.name}
                                    </span>
                                </div>
                                <div style={{ fontSize: '11px', color: '#333', lineHeight: '1.2' }}>
                                    {job.rpgProfile.passiveSkill.description}
                                </div>
                            </div>

                            {/* Ultimate Skill */}
                            <div style={{
                                border: '1px solid #b22222',
                                background: '#fff0f5',
                                borderRadius: '4px',
                                padding: '6px'
                            }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '2px' }}>
                                    <span style={{
                                        background: '#dc143c', color: '#fff', fontSize: '10px',
                                        padding: '1px 4px', borderRadius: '3px', fontWeight: 'bold'
                                    }}>ULTIMATE</span>
                                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#8b0000' }}>
                                        {job.rpgProfile.ultimateSkill.name}
                                    </span>
                                </div>
                                <div style={{ fontSize: '11px', color: '#333', lineHeight: '1.2' }}>
                                    {job.rpgProfile.ultimateSkill.description}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            {/* Card Footer Line */}
            <div style={{
                position: 'absolute',
                bottom: '8px',
                right: '25px',
                fontSize: '12px',
                color: isRare ? '#fff' : '#5c3a21', // White text on Rare
                fontWeight: 'bold',
                textShadow: isRare ? '1px 1px 2px #000' : 'none'
            }}>
                MBTI RPG ADVENTURE CARD
            </div>
        </div>
    );
});

ShareCard.displayName = 'ShareCard';

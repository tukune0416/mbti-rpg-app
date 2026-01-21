import React from 'react';
import type { Job, Stats } from '../../types';

interface ResultCardProps {
    job: Job & { finalStats: Stats };
    onReincarnate: () => void; // Proceed to Real World result
}

export const ResultCard: React.FC<ResultCardProps> = ({ job, onReincarnate }) => {
    const maxStat = 5.0;

    return (
        <div className="result-container" style={{
            textAlign: 'center', color: 'white', height: '100vh', overflowY: 'auto',
            background: '#2d1b2e', padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center'
        }}>
            <h2 style={{ fontFamily: 'var(--font-header)', color: '#ffcc00', textShadow: '2px 2px 0 #000', marginBottom: '20px' }}>
                ADVENTURER REGISTERED!
            </h2>

            {/* Job Image & Title */}
            <div style={{ marginBottom: '20px' }}>
                <img
                    src={job.image}
                    alt={job.title}
                    style={{ height: '250px', objectFit: 'contain', border: '4px double white', background: 'rgba(0,0,0,0.5)' }}
                />
                <h1 style={{ fontSize: '2rem', margin: '10px 0', color: '#4488ff', fontFamily: 'var(--font-header)' }}>
                    [{job.code}] {job.title}
                </h1>
                <p style={{ fontStyle: 'italic', color: '#aaa' }}>{job.description}</p>
            </div>

            {/* Stats Block */}
            <div className="stats-box" style={{
                border: '2px solid white', padding: '20px', width: '90%', maxWidth: '500px',
                backgroundColor: 'rgba(0,0,0,0.5)', marginBottom: '20px'
            }}>
                <h3 style={{ borderBottom: '1px solid white', paddingBottom: '10px', marginBottom: '15px' }}>STATUS</h3>

                {Object.entries(job.finalStats).map(([key, value]) => (
                    <div key={key} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ width: '40px', fontWeight: 'bold', color: '#ffcc00' }}>{key}</span>
                        <div style={{ flex: 1, background: '#333', height: '15px', marginRight: '10px', position: 'relative' }}>
                            <div style={{
                                width: `${(value / maxStat) * 100}%`,
                                height: '100%',
                                background: 'linear-gradient(to right, #0088ff, #00ffff)',
                                transition: 'width 1s ease-out'
                            }} />
                        </div>
                        <span style={{ width: '30px', textAlign: 'right' }}>{value.toFixed(1)}</span>
                    </div>
                ))}
            </div>

            {/* Play Style */}
            <div style={{ width: '90%', maxWidth: '500px', textAlign: 'left', marginBottom: '30px' }}>
                <h3 style={{ color: '#ffcc00', borderBottom: '1px solid #555' }}>BATTLE STYLE</h3>
                <ul style={{ paddingLeft: '20px', lineHeight: '1.6' }}>
                    {job.playStyle.map((text, i) => (
                        <li key={i} style={{ marginBottom: '5px' }}>{text}</li>
                    ))}
                </ul>
            </div>

            <button
                onClick={onReincarnate}
                style={{
                    marginTop: 'auto', marginBottom: '40px',
                    fontSize: '1.5rem', padding: '15px 40px',
                    background: 'linear-gradient(to bottom, #aa0000, #550000)',
                    border: '4px double white', color: '#ffcc00', cursor: 'pointer'
                }}
            >
                現実世界に転生する
            </button>
        </div>
    );
};

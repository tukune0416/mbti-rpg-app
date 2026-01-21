import React from 'react';
import type { MBTICode } from '../../types';
import { jobs } from '../../lib/mbtiCalculator';

interface JobDictionaryProps {
    onSelectJob: (jobCode: MBTICode) => void;
    onClose: () => void;
}

export const JobDictionary: React.FC<JobDictionaryProps> = ({ onSelectJob, onClose }) => {
    return (
        <div className="zukan-container" style={{
            width: '100vw', height: '100vh', background: '#2d1b2e',
            display: 'flex', flexDirection: 'column', alignItems: 'center',
            overflowY: 'auto', padding: '20px', color: 'white'
        }}>
            <h1 style={{
                fontFamily: 'var(--font-header)', color: '#ffcc00',
                borderBottom: '4px double white', paddingBottom: '10px', marginBottom: '30px'
            }}>
                ADVENTURER ARCHIVES
            </h1>

            <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '20px',
                width: '100%', maxWidth: '1000px', marginBottom: '40px'
            }}>
                {Object.values(jobs).map((job) => (
                    <div
                        key={job.code}
                        onClick={() => onSelectJob(job.code)}
                        style={{
                            background: 'rgba(0,0,0,0.5)', border: '2px solid #666', borderRadius: '8px',
                            padding: '10px', cursor: 'pointer', textAlign: 'center',
                            transition: 'transform 0.1s, border-color 0.1s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = '#ffcc00';
                            e.currentTarget.style.transform = 'translateY(-5px)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = '#666';
                            e.currentTarget.style.transform = 'translateY(0)';
                        }}
                    >
                        <div style={{
                            width: '100%', height: '120px', overflow: 'hidden',
                            borderRadius: '4px', marginBottom: '10px', background: '#000'
                        }}>
                            <img src={job.image} alt={job.title} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                        <div style={{ color: '#aaa', fontSize: '0.8rem', fontWeight: 'bold' }}>{job.code}</div>
                        <div style={{ color: 'white', fontSize: '0.9rem' }}>{job.title}</div>
                    </div>
                ))}
            </div>

            <button
                onClick={onClose}
                style={{
                    padding: '10px 40px', fontSize: '1.2rem',
                    background: '#555', border: '2px solid white', borderRadius: '4px'
                }}
            >
                タイトルに戻る
            </button>
        </div>
    );
};

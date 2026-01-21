import React from 'react';
import '../../styles/global.css'; // Ensure global styles are active

interface GameContainerProps {
    children: React.ReactNode;
    backgroundImage?: string;
}

export const GameContainer: React.FC<GameContainerProps> = ({ children, backgroundImage }) => {
    return (
        <div
            className="screen-container"
            style={{
                backgroundImage: backgroundImage ? `url(${backgroundImage})` : 'none',
                backgroundColor: backgroundImage ? 'transparent' : 'var(--color-bg)'
            }}
        >
            <div className="rpg-window" style={{ maxWidth: '800px', width: '90%', maxHeight: '90vh', overflowY: 'auto' }}>
                {children}
            </div>
        </div>
    );
};


import React from 'react';

export const GoalIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2a5 5 0 0 0-5 5v1a5 5 0 0 0 5 5h0a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5Z" />
        <path d="M12 13v4" />
        <path d="M16 13v4" />
        <path d="M8 13v4" />
        <path d="M18 17H6" />
        <path d="m12 17-1.5 4" />
        <path d="m12 17 1.5 4" />
    </svg>
);

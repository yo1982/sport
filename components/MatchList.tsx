
import React from 'react';
import type { Match, Prediction } from '../types';
import { MatchStatus } from '../types';
import { MatchCard } from './MatchCard';

interface MatchListProps {
    matches: Match[];
    userPredictions: Prediction[];
    onPredict: (match: Match) => void;
}

export const MatchList: React.FC<MatchListProps> = ({ matches, userPredictions, onPredict }) => {
    const liveMatches = matches.filter(m => m.status === MatchStatus.LIVE);
    const upcomingMatches = matches.filter(m => m.status === MatchStatus.UPCOMING);
    const finishedMatches = matches.filter(m => m.status === MatchStatus.FINISHED);

    const renderMatches = (matchList: Match[], title: string) => {
        if (matchList.length === 0) return null;
        return (
            <div className="mb-8">
                <h2 className="text-2xl font-bold text-white mb-4 border-r-4 border-yellow-500 pr-4">{title}</h2>
                {matchList.map(match => (
                    <MatchCard 
                        key={match.id} 
                        match={match}
                        userPrediction={userPredictions.find(p => p.matchId === match.id)}
                        onPredict={onPredict}
                    />
                ))}
            </div>
        );
    };

    return (
        <div>
            {renderMatches(liveMatches, 'مباشر الآن')}
            {renderMatches(upcomingMatches, 'المباريات القادمة')}
            {renderMatches(finishedMatches, 'النتائج النهائية')}
        </div>
    );
};

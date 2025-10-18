
import React from 'react';
import type { Match, Prediction } from '../types';
import { MatchStatus, Tier } from '../types';
import { GoalIcon } from './icons/GoalIcon';

interface MatchCardProps {
    match: Match;
    userPrediction?: Prediction;
    onPredict: (match: Match) => void;
}

const MatchStatusBadge: React.FC<{ status: MatchStatus; kickoffAt: Date }> = ({ status, kickoffAt }) => {
    if (status === MatchStatus.UPCOMING) {
        const minutesToKickoff = Math.round((kickoffAt.getTime() - Date.now()) / (1000 * 60));
        if (minutesToKickoff > 60) {
            return <div className="text-center text-gray-400 text-sm">{kickoffAt.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}</div>;
        }
        return <div className="text-center text-yellow-400 text-sm animate-pulse">تبدأ قريباً</div>;
    }
    if (status === MatchStatus.LIVE) {
        const minutes = Math.floor((Date.now() - kickoffAt.getTime()) / (1000 * 60));
        return <div className="text-center text-red-500 font-bold animate-pulse text-sm">مباشر: '{minutes}</div>;
    }
    return <div className="text-center text-gray-400 text-sm">انتهت</div>;
};

const TierBadge: React.FC<{ tier: Tier }> = ({ tier }) => {
    const tierInfo = {
        [Tier.T1]: { text: 'T1 - نتيجة دقيقة', color: 'bg-green-500 text-white' },
        [Tier.T2]: { text: 'T2 - فارق أهداف', color: 'bg-blue-500 text-white' },
        [Tier.T3]: { text: 'T3 - فائز صحيح', color: 'bg-yellow-500 text-gray-900' },
        [Tier.NONE]: { text: 'غير صحيح', color: 'bg-gray-600 text-gray-300' },
    };
    const info = tierInfo[tier];
    return <div className={`text-xs px-2 py-1 rounded-full font-semibold ${info.color}`}>{info.text}</div>;
};


export const MatchCard: React.FC<MatchCardProps> = ({ match, userPrediction, onPredict }) => {
    const isPredictionLocked = (match.kickoffAt.getTime() - Date.now()) < 5 * 60 * 1000; // Lock 5 mins before

    return (
        <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-4 mb-4 transition-transform hover:scale-[1.02]">
            <MatchStatusBadge status={match.status} kickoffAt={match.kickoffAt} />

            <div className="flex justify-between items-center my-3">
                <div className="flex-1 flex flex-col items-center text-center">
                    <img src={match.homeTeam.logo} alt={match.homeTeam.name} className="w-12 h-12 mb-2"/>
                    <span className="font-bold text-white">{match.homeTeam.name}</span>
                </div>
                <div className="text-3xl font-bold text-white px-4">
                    {match.status !== MatchStatus.UPCOMING ? `${match.homeScore} - ${match.awayScore}` : 'VS'}
                </div>
                <div className="flex-1 flex flex-col items-center text-center">
                    <img src={match.awayTeam.logo} alt={match.awayTeam.name} className="w-12 h-12 mb-2"/>
                    <span className="font-bold text-white">{match.awayTeam.name}</span>
                </div>
            </div>

            {match.events.length > 0 && (
                 <div className="border-t border-gray-700 mt-3 pt-3">
                    {match.events.map((event, index) => (
                        <div key={index} className="flex items-center justify-center text-xs text-gray-300 mb-1">
                            <GoalIcon className="w-4 h-4 text-yellow-400 ml-2" />
                            <span>هدف! {event.playerName} في الدقيقة {event.minute}</span>
                        </div>
                    ))}
                </div>
            )}
            
            <div className="mt-4 pt-4 border-t border-gray-700">
                {match.status === MatchStatus.UPCOMING && !isPredictionLocked && (
                    <button onClick={() => onPredict(match)} className="w-full bg-yellow-500 text-gray-900 font-bold py-2 rounded-lg hover:bg-yellow-400 transition-colors">
                        {userPrediction ? `تغيير التوقع (${userPrediction.homePrediction}-${userPrediction.awayPrediction})` : 'توقع النتيجة'}
                    </button>
                )}
                 {match.status === MatchStatus.UPCOMING && isPredictionLocked && (
                    <div className="text-center text-sm text-gray-400 p-2 bg-gray-700 rounded-lg">
                        التوقعات مقفلة
                    </div>
                 )}

                {match.status !== MatchStatus.UPCOMING && userPrediction && (
                    <div className="flex justify-between items-center bg-gray-700 p-2 rounded-lg">
                        <div className="text-sm text-gray-300">
                            <span>توقعك: </span>
                            <span className="font-bold text-white">{userPrediction.homePrediction} - {userPrediction.awayPrediction}</span>
                        </div>
                        {userPrediction.grade && (
                             <div className="flex flex-col items-end">
                                <TierBadge tier={userPrediction.grade.tier} />
                                <span className="text-sm font-bold text-yellow-400 mt-1">+{userPrediction.grade.points} نقطة</span>
                             </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

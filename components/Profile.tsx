
import React from 'react';
import type { User, Match } from '../types';
import { Tier } from '../types';

interface ProfileProps {
    user: User;
    matches: Match[];
}

export const Profile: React.FC<ProfileProps> = ({ user, matches }) => {
    const totalPredictions = user.predictions.filter(p => p.grade).length;
    const tierCounts = {
        [Tier.T1]: user.predictions.filter(p => p.grade?.tier === Tier.T1).length,
        [Tier.T2]: user.predictions.filter(p => p.grade?.tier === Tier.T2).length,
        [Tier.T3]: user.predictions.filter(p => p.grade?.tier === Tier.T3).length,
    };
    const accuracy = totalPredictions > 0 ? ((tierCounts.T1 + tierCounts.T2 + tierCounts.T3) / totalPredictions * 100).toFixed(1) : 0;
    
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6">
            <div className="flex items-center mb-8">
                <div className="w-20 h-20 bg-yellow-500 rounded-full flex items-center justify-center text-3xl font-bold text-gray-900 ml-4">
                    {user.name.charAt(0)}
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-white">{user.name}</h2>
                    <p className="text-yellow-400 text-xl font-bold">{user.totalPoints} نقطة</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 text-center">
                <div className="bg-gray-700 p-4 rounded-lg">
                    <p className="text-gray-400">إجمالي التوقعات</p>
                    <p className="text-2xl font-bold text-white">{totalPredictions}</p>
                </div>
                 <div className="bg-gray-700 p-4 rounded-lg">
                    <p className="text-gray-400">نسبة الدقة</p>
                    <p className="text-2xl font-bold text-white">{accuracy}%</p>
                </div>
                <div className="bg-gray-700 p-4 rounded-lg">
                    <p className="text-gray-400">توقعات T1 (دقيقة)</p>
                    <p className="text-2xl font-bold text-white">{tierCounts.T1}</p>
                </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4 border-r-4 border-yellow-500 pr-4">سجل التوقعات</h3>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {user.predictions.sort((a,b) => b.id - a.id).map(prediction => {
                     const match = matches.find(m => m.id === prediction.matchId);
                     if (!match) return null;
                     return (
                         <div key={prediction.id} className="bg-gray-700 p-3 rounded-lg flex justify-between items-center">
                             <div>
                                <p className="font-semibold text-white">{match.homeTeam.name} ضد {match.awayTeam.name}</p>
                                <p className="text-sm text-gray-400">
                                    توقعك: {prediction.homePrediction}-{prediction.awayPrediction} | 
                                    النتيجة: {match.homeScore}-{match.awayScore}
                                </p>
                             </div>
                             {prediction.grade && (
                                <div className="text-right">
                                    <span className="font-bold text-yellow-400">+{prediction.grade.points} نقطة</span>
                                    <p className="text-xs text-gray-300">{prediction.grade.tier}</p>
                                </div>
                             )}
                         </div>
                     );
                })}
            </div>
        </div>
    );
};

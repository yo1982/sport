
import React, { useState } from 'react';
import type { Match, Prediction } from '../types';

interface PredictionModalProps {
    match: Match;
    userPrediction: Prediction | undefined;
    onClose: () => void;
    onSubmit: (matchId: number, home: number, away: number) => void;
}

export const PredictionModal: React.FC<PredictionModalProps> = ({ match, userPrediction, onClose, onSubmit }) => {
    const [home, setHome] = useState<number | ''>(userPrediction?.homePrediction ?? '');
    const [away, setAway] = useState<number | ''>(userPrediction?.awayPrediction ?? '');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (home !== '' && away !== '') {
            onSubmit(match.id, home, away);
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 transition-opacity" onClick={onClose}>
            <div className="bg-gray-800 rounded-xl shadow-2xl p-6 w-full max-w-sm border border-gray-700" onClick={e => e.stopPropagation()}>
                <h2 className="text-2xl font-bold text-center text-white mb-2">توقع نتيجة المباراة</h2>
                <p className="text-center text-gray-400 mb-6">{match.homeTeam.name} ضد {match.awayTeam.name}</p>
                <form onSubmit={handleSubmit}>
                    <div className="flex items-center justify-around mb-6">
                        <div className="flex flex-col items-center">
                            <img src={match.homeTeam.logo} alt={match.homeTeam.name} className="w-16 h-16 mb-2" />
                            <label htmlFor="home-score" className="text-white font-semibold">{match.homeTeam.name}</label>
                            <input
                                id="home-score"
                                type="number"
                                min="0"
                                value={home}
                                onChange={e => setHome(e.target.value === '' ? '' : parseInt(e.target.value))}
                                className="w-20 mt-2 text-center text-3xl font-bold bg-gray-700 text-white rounded-lg p-2 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                            />
                        </div>
                        <span className="text-4xl text-gray-500 font-bold">:</span>
                        <div className="flex flex-col items-center">
                            <img src={match.awayTeam.logo} alt={match.awayTeam.name} className="w-16 h-16 mb-2" />
                            <label htmlFor="away-score" className="text-white font-semibold">{match.awayTeam.name}</label>
                            <input
                                id="away-score"
                                type="number"
                                min="0"
                                value={away}
                                onChange={e => setAway(e.target.value === '' ? '' : parseInt(e.target.value))}
                                className="w-20 mt-2 text-center text-3xl font-bold bg-gray-700 text-white rounded-lg p-2 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                            />
                        </div>
                    </div>
                    <div className="flex justify-between items-center mt-8">
                        <button type="button" onClick={onClose} className="py-2 px-6 bg-gray-600 text-white rounded-lg hover:bg-gray-500 transition-colors">
                            إغلاق
                        </button>
                        <button type="submit" className="py-2 px-6 bg-yellow-500 text-gray-900 font-bold rounded-lg hover:bg-yellow-400 transition-colors disabled:bg-gray-500 disabled:cursor-not-allowed" disabled={home === '' || away === ''}>
                            تأكيد التوقع
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

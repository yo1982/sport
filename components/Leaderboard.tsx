
import React, { useState, useEffect } from 'react';
import type { LeaderboardEntry } from '../types';
import { fetchLeaderboard } from '../services/api';

export const Leaderboard: React.FC = () => {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadLeaderboard = async () => {
            setLoading(true);
            const data = await fetchLeaderboard();
            setLeaderboard(data);
            setLoading(false);
        };
        loadLeaderboard();
    }, []);

    if (loading) {
        return <div className="text-center text-white py-10">تحميل لوحة الصدارة...</div>;
    }
    
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6">
            <h2 className="text-3xl font-bold text-white mb-6 border-r-4 border-yellow-500 pr-4">لوحة الصدارة</h2>
            <div className="overflow-x-auto">
                <table className="w-full text-right text-gray-300">
                    <thead className="text-sm text-gray-400 uppercase bg-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3 rounded-r-lg">الترتيب</th>
                            <th scope="col" className="px-6 py-3">الاسم</th>
                            <th scope="col" className="px-6 py-3 rounded-l-lg">النقاط</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaderboard.map(entry => (
                            <tr key={entry.user.id} className={`border-b border-gray-700 ${entry.user.id === 1 ? 'bg-yellow-500 bg-opacity-20' : ''}`}>
                                <td className="px-6 py-4 font-bold text-xl text-white">
                                    <span className={`flex items-center justify-center w-8 h-8 rounded-full ${entry.rank === 1 ? 'bg-yellow-500 text-gray-900' : entry.rank === 2 ? 'bg-gray-400 text-gray-900' : entry.rank === 3 ? 'bg-yellow-700 text-white' : 'bg-gray-600'}`}>
                                        {entry.rank}
                                    </span>
                                </td>
                                <td className="px-6 py-4 font-semibold text-white">
                                    {entry.user.name} {entry.user.id === 1 && '(أنت)'}
                                </td>
                                <td className="px-6 py-4 font-bold text-lg text-yellow-400">
                                    {entry.user.totalPoints}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

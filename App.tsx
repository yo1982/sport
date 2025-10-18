
import React, { useState, useEffect, useCallback } from 'react';
import type { Match, User, Prediction } from './types';
import { View } from './types';
import { fetchMatches, fetchUser, submitPrediction, simulateLiveMatches } from './services/api';
import { MatchList } from './components/MatchList';
import { PredictionModal } from './components/PredictionModal';
import { Leaderboard } from './components/Leaderboard';
import { Profile } from './components/Profile';

const App: React.FC = () => {
    const [view, setView] = useState<View>(View.MATCHES);
    const [matches, setMatches] = useState<Match[]>([]);
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);

    const loadData = useCallback(async () => {
        try {
            const [matchesData, userData] = await Promise.all([fetchMatches(), fetchUser()]);
            setMatches(matchesData.map(m => ({ ...m, kickoffAt: new Date(m.kickoffAt) })));
            setUser(userData);
        } catch (err) {
            setError('فشل في تحميل البيانات. الرجاء المحاولة مرة أخرى.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        loadData();
        const interval = setInterval(() => {
            simulateLiveMatches();
            fetchMatches().then(data => setMatches(data.map(m => ({ ...m, kickoffAt: new Date(m.kickoffAt) }))));
        }, 5000); // Simulate live updates every 5 seconds

        return () => clearInterval(interval);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const handlePredictionSubmit = async (matchId: number, home: number, away: number) => {
        if (!user) return;
        const newPrediction = await submitPrediction(matchId, home, away);
        
        const updatedPredictions = [...user.predictions.filter(p => p.matchId !== matchId), newPrediction];
        setUser({ ...user, predictions: updatedPredictions });
        setSelectedMatch(null);
    };

    const NavButton: React.FC<{ targetView: View; label: string }> = ({ targetView, label }) => (
        <button
            onClick={() => setView(targetView)}
            className={`px-4 py-2 rounded-md font-semibold transition-colors ${view === targetView ? 'bg-yellow-500 text-gray-900' : 'bg-gray-700 text-white hover:bg-gray-600'}`}
        >
            {label}
        </button>
    );

    const renderView = () => {
        if (loading) return <div className="text-center text-white py-20 text-xl">جار التحميل...</div>;
        if (error) return <div className="text-center text-red-500 py-20">{error}</div>;
        if (!user) return null;

        switch (view) {
            case View.LEADERBOARD:
                return <Leaderboard />;
            case View.PROFILE:
                return <Profile user={user} matches={matches} />;
            case View.MATCHES:
            default:
                return <MatchList matches={matches} userPredictions={user.predictions} onPredict={setSelectedMatch} />;
        }
    };

    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans">
            <header className="bg-gray-800 shadow-md sticky top-0 z-10 border-b border-gray-700">
                <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-yellow-500">دوري التوقعات</h1>
                    <div className="space-x-2 space-x-reverse">
                       <NavButton targetView={View.MATCHES} label="المباريات" />
                       <NavButton targetView={View.LEADERBOARD} label="الصدارة" />
                       <NavButton targetView={View.PROFILE} label="ملفي الشخصي" />
                    </div>
                </nav>
            </header>

            <main className="container mx-auto p-4">
                {renderView()}
            </main>

            {selectedMatch && (
                <PredictionModal
                    match={selectedMatch}
                    userPrediction={user?.predictions.find(p => p.matchId === selectedMatch.id)}
                    onClose={() => setSelectedMatch(null)}
                    onSubmit={handlePredictionSubmit}
                />
            )}
            
            <footer className="text-center py-6 mt-8 text-gray-500 text-sm">
                <p>&copy; 2024 دوري التوقعات. جميع الحقوق محفوظة.</p>
            </footer>
        </div>
    );
};

export default App;


import type { Match, Prediction, User, LeaderboardEntry, Grade } from '../types';
import { MatchStatus, Tier } from '../types';
import { TEAMS, PLAYERS, TIER_POINTS } from '../constants';

// --- MOCK DATABASE ---
let mockMatches: Match[] = [
    { id: 1, homeTeam: TEAMS[0], awayTeam: TEAMS[1], kickoffAt: new Date(Date.now() + 10 * 60 * 1000), status: MatchStatus.UPCOMING, homeScore: 0, awayScore: 0, events: [] },
    { id: 2, homeTeam: TEAMS[2], awayTeam: TEAMS[3], kickoffAt: new Date(Date.now() - 15 * 60 * 1000), status: MatchStatus.LIVE, homeScore: 1, awayScore: 0, events: [{ minute: 22, type: 'GOAL', playerName: PLAYERS[4].name, teamId: 3 }] },
    { id: 3, homeTeam: TEAMS[1], awayTeam: TEAMS[2], kickoffAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), status: MatchStatus.FINISHED, homeScore: 2, awayScore: 2, events: [] },
    { id: 4, homeTeam: TEAMS[3], awayTeam: TEAMS[0], kickoffAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), status: MatchStatus.FINISHED, homeScore: 1, awayScore: 3, events: [] },
];

let mockUser: User = {
    id: 1,
    name: 'عبدالله',
    predictions: [
        { id: 103, userId: 1, matchId: 3, homePrediction: 2, awayPrediction: 1 },
        { id: 104, userId: 1, matchId: 4, homePrediction: 1, awayPrediction: 2 },
    ],
    totalPoints: 0,
};

// --- API FUNCTIONS ---

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const fetchMatches = async (): Promise<Match[]> => {
    await delay(500);
    return JSON.parse(JSON.stringify(mockMatches));
};

export const fetchUser = async (): Promise<User> => {
    await delay(300);
    // Grade past predictions before returning user
    mockUser.predictions.forEach(p => {
        if (!p.grade) {
            const match = mockMatches.find(m => m.id === p.matchId);
            if (match && match.status === MatchStatus.FINISHED) {
                p.grade = gradePrediction(p, match);
            }
        }
    });
    mockUser.totalPoints = mockUser.predictions.reduce((acc, p) => acc + (p.grade?.points || 0), 0);
    return JSON.parse(JSON.stringify(mockUser));
};

export const submitPrediction = async (matchId: number, homePrediction: number, awayPrediction: number): Promise<Prediction> => {
    await delay(400);
    const existingPredictionIndex = mockUser.predictions.findIndex(p => p.matchId === matchId);
    const newPrediction: Prediction = { id: Date.now(), userId: mockUser.id, matchId, homePrediction, awayPrediction };
    
    if (existingPredictionIndex > -1) {
        mockUser.predictions[existingPredictionIndex] = newPrediction;
    } else {
        mockUser.predictions.push(newPrediction);
    }
    return newPrediction;
};

export const fetchLeaderboard = async (): Promise<LeaderboardEntry[]> => {
    await delay(600);
    // In a real app, this would query a database. Here we just mock a few users.
    return [
        { rank: 1, user: { id: 10, name: 'محمد', totalPoints: 125, predictions: [] } },
        { rank: 2, user: { id: 11, name: 'فاطمة', totalPoints: 110, predictions: [] } },
        { rank: 3, user: { id: 1, name: mockUser.name, totalPoints: mockUser.totalPoints, predictions: [] } },
        { rank: 4, user: { id: 12, name: 'خالد', totalPoints: 85, predictions: [] } },
    ].sort((a, b) => b.user.totalPoints - a.user.totalPoints).map((u, i) => ({ ...u, rank: i + 1 }));
};

// --- SIMULATION LOGIC ---
export const simulateLiveMatches = () => {
    mockMatches.forEach(match => {
        if (match.status === MatchStatus.LIVE) {
            const minutes = (Date.now() - match.kickoffAt.getTime()) / (60 * 1000);
            if (minutes > 90) {
                match.status = MatchStatus.FINISHED;
                return;
            }
            if (Math.random() < 0.01) { // 1% chance of a goal each tick
                const scoringTeamId = Math.random() < 0.5 ? match.homeTeam.id : match.awayTeam.id;
                const player = PLAYERS.find(p => p.teamId === scoringTeamId)!;
                if (scoringTeamId === match.homeTeam.id) {
                    match.homeScore++;
                } else {
                    match.awayScore++;
                }
                match.events.push({ minute: Math.floor(minutes), type: 'GOAL', playerName: player.name, teamId: scoringTeamId });
            }
        } else if (match.status === MatchStatus.UPCOMING && match.kickoffAt.getTime() < Date.now()) {
            match.status = MatchStatus.LIVE;
        }
    });
};

const gradePrediction = (prediction: Prediction, match: Match): Grade => {
    const { homePrediction, awayPrediction } = prediction;
    const { homeScore, awayScore } = match;

    if (homePrediction === homeScore && awayPrediction === awayScore) {
        return { tier: Tier.T1, points: TIER_POINTS.T1 };
    }

    const predictedWinner = homePrediction > awayPrediction ? 'home' : homePrediction < awayPrediction ? 'away' : 'draw';
    const actualWinner = homeScore > awayScore ? 'home' : homeScore < awayScore ? 'away' : 'draw';
    
    if (predictedWinner === actualWinner && predictedWinner !== 'draw') {
        const predictedDiff = Math.abs(homePrediction - awayPrediction);
        const actualDiff = Math.abs(homeScore - awayScore);
        if (predictedDiff === actualDiff) {
            return { tier: Tier.T2, points: TIER_POINTS.T2 };
        }
        return { tier: Tier.T3, points: TIER_POINTS.T3 };
    }
    
    // Note: a correct 'draw' prediction only gets points if the score is exact (T1).
    // The user rules say: "لو توقع تعادل وهو تعادل لكن الأرقام مختلفة → لا نقاط"
    return { tier: Tier.NONE, points: TIER_POINTS.NONE };
};

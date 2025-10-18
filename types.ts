
export interface Team {
    id: number;
    name: string;
    logo: string;
}

export interface Player {
    id: number;
    name: string;
    teamId: number;
}

export enum MatchStatus {
    UPCOMING = 'UPCOMING',
    LIVE = 'LIVE',
    FINISHED = 'FINISHED',
}

export interface MatchEvent {
    minute: number;
    type: 'GOAL' | 'YELLOW_CARD' | 'RED_CARD';
    playerName: string;
    teamId: number;
}

export interface Match {
    id: number;
    homeTeam: Team;
    awayTeam: Team;
    kickoffAt: Date;
    status: MatchStatus;
    homeScore: number;
    awayScore: number;
    events: MatchEvent[];
}

export interface Prediction {
    id: number;
    userId: number;
    matchId: number;
    homePrediction: number;
    awayPrediction: number;
    grade?: Grade;
}

export enum Tier {
    T3 = 'T3', // Correct winner
    T2 = 'T2', // Correct winner and goal difference
    T1 = 'T1', // Exact score
    NONE = 'NONE',
}

export interface Grade {
    tier: Tier;
    points: number;
}

export interface User {
    id: number;
    name: string;
    predictions: Prediction[];
    totalPoints: number;
}

export interface LeaderboardEntry {
    rank: number;
    user: User;
}

export enum View {
    MATCHES = 'MATCHES',
    LEADERBOARD = 'LEADERBOARD',
    PROFILE = 'PROFILE',
}

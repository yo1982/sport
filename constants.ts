import type { Team, Player } from './types';
import { Tier } from './types';

export const TEAMS: Team[] = [
    { id: 1, name: 'الهلال', logo: 'https://ssl.gstatic.com/onebox/media/sports/logos/VWPDfa3v_dsrAoSwi92Oyw_48x48.png' },
    { id: 2, name: 'النصر', logo: 'https://ssl.gstatic.com/onebox/media/sports/logos/nS_2mDk2AZV4pCI0XTnH5A_48x48.png' },
    { id: 3, name: 'الاتحاد', logo: 'https://ssl.gstatic.com/onebox/media/sports/logos/uRhIimPy-2Q2yluTrEcaqg_48x48.png' },
    { id: 4, name: 'الأهلي', logo: 'https://ssl.gstatic.com/onebox/media/sports/logos/C0f5t2MLerwHh7S0eT22mg_48x48.png' },
];

export const PLAYERS: Player[] = [
    { id: 101, name: 'سالم الدوسري', teamId: 1 },
    { id: 102, name: 'ألكساندر ميتروفيتش', teamId: 1 },
    { id: 201, name: 'كريستيانو رونالدو', teamId: 2 },
    { id: 202, name: 'ساديو ماني', teamId: 2 },
    { id: 301, name: 'كريم بنزيما', teamId: 3 },
    { id: 302, name: 'نغولو كانتي', teamId: 3 },
    { id: 401, name: 'رياض محرز', teamId: 4 },
    { id: 402, name: 'روبرتو فيرمينو', teamId: 4 },
];

// FIX: The `Tier` enum is used as a value below, so it must be imported as a value, not a type.
export const TIER_POINTS: Record<Tier, number> = {
    [Tier.T1]: 10,
    [Tier.T2]: 5,
    [Tier.T3]: 2,
    [Tier.NONE]: 0,
};
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../lib/api';

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: 'milestone' | 'reading' | 'time';
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    earned: boolean;
    earnedAt?: string;
    progress: number;
    rewards: {
        xp: number;
        title?: string;
    };
}

interface GamificationState {
    achievements: Achievement[];
    loading: boolean;
    error: string | null;
}

const initialState: GamificationState = {
    achievements: [],
    loading: false,
    error: null,
};

export const fetchAchievements = createAsyncThunk(
    'gamification/fetchAchievements',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get<Achievement[]>('/achievements');
            return response;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch achievements');
        }
    }
);

const gamificationSlice = createSlice({
    name: 'gamification',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAchievements.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchAchievements.fulfilled, (state, action: PayloadAction<Achievement[]>) => {
                state.loading = false;
                state.achievements = action.payload;
            })
            .addCase(fetchAchievements.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export default gamificationSlice.reducer;

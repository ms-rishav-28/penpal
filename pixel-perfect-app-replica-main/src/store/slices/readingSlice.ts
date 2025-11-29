import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../lib/api';

export interface ReadingSession {
    _id: string;
    bookId: string;
    duration: number; // in minutes
    pagesRead?: number;
    date: string;
    notes?: string;
}

interface ReadingState {
    sessions: ReadingSession[];
    loading: boolean;
    error: string | null;
}

const initialState: ReadingState = {
    sessions: [],
    loading: false,
    error: null,
};

export const fetchSessions = createAsyncThunk(
    'reading/fetchSessions',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get<ReadingSession[]>('/reading-sessions');
            return response;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch reading sessions');
        }
    }
);

export const logSession = createAsyncThunk(
    'reading/logSession',
    async (sessionData: Partial<ReadingSession>, { rejectWithValue }) => {
        try {
            const response = await api.post<ReadingSession>('/reading-sessions', sessionData);
            return response;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to log session');
        }
    }
);

const readingSlice = createSlice({
    name: 'reading',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchSessions.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchSessions.fulfilled, (state, action: PayloadAction<ReadingSession[]>) => {
                state.loading = false;
                state.sessions = action.payload;
            })
            .addCase(fetchSessions.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            .addCase(logSession.fulfilled, (state, action: PayloadAction<ReadingSession>) => {
                state.sessions.push(action.payload);
            });
    },
});

export default readingSlice.reducer;

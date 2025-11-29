import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../lib/api';

export interface Post {
    id: string;
    userId: string;
    userName: string;
    userAvatar?: string;
    content: string;
    likes: number;
    comments: number;
    createdAt: string;
    bookId?: string;
    bookTitle?: string;
}

interface SocialState {
    feed: Post[];
    following: string[];
    followers: string[];
    loading: boolean;
    error: string | null;
}

const initialState: SocialState = {
    feed: [],
    following: [],
    followers: [],
    loading: false,
    error: null,
};

export const fetchFeed = createAsyncThunk(
    'social/fetchFeed',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get<Post[]>('/social/feed');
            return response;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch feed');
        }
    }
);

const socialSlice = createSlice({
    name: 'social',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchFeed.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchFeed.fulfilled, (state, action: PayloadAction<Post[]>) => {
                state.loading = false;
                state.feed = action.payload;
            })
            .addCase(fetchFeed.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export default socialSlice.reducer;

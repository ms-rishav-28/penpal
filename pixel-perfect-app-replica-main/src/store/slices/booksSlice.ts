import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import api from '../../lib/api';

export interface Book {
    _id: string;
    title: string;
    author: string;
    cover?: string;
    progress: number;
    totalParams?: number; // pages or minutes
    status: 'reading' | 'completed' | 'want_to_read';
    rating?: number;
    genre?: string[];
    startedAt?: string;
    completedAt?: string;
}

interface BooksState {
    items: Book[];
    loading: boolean;
    error: string | null;
}

const initialState: BooksState = {
    items: [],
    loading: false,
    error: null,
};

export const fetchBooks = createAsyncThunk(
    'books/fetchBooks',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get<Book[]>('/books');
            return response;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to fetch books');
        }
    }
);

export const addBook = createAsyncThunk(
    'books/addBook',
    async (bookData: Partial<Book>, { rejectWithValue }) => {
        try {
            const response = await api.post<Book>('/books', bookData);
            return response;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to add book');
        }
    }
);

export const updateBook = createAsyncThunk(
    'books/updateBook',
    async ({ id, data }: { id: string; data: Partial<Book> }, { rejectWithValue }) => {
        try {
            const response = await api.put<Book>(`/books/${id}`, data);
            return response;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to update book');
        }
    }
);

export const deleteBook = createAsyncThunk(
    'books/deleteBook',
    async (id: string, { rejectWithValue }) => {
        try {
            await api.delete(`/books/${id}`);
            return id;
        } catch (error: any) {
            return rejectWithValue(error.message || 'Failed to delete book');
        }
    }
);

const booksSlice = createSlice({
    name: 'books',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch Books
            .addCase(fetchBooks.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchBooks.fulfilled, (state, action: PayloadAction<Book[]>) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchBooks.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Add Book
            .addCase(addBook.fulfilled, (state, action: PayloadAction<Book>) => {
                state.items.push(action.payload);
            })
            // Update Book
            .addCase(updateBook.fulfilled, (state, action: PayloadAction<Book>) => {
                const index = state.items.findIndex(book => book._id === action.payload._id);
                if (index !== -1) {
                    state.items[index] = action.payload;
                }
            })
            // Delete Book
            .addCase(deleteBook.fulfilled, (state, action: PayloadAction<string>) => {
                state.items = state.items.filter(book => book._id !== action.payload);
            });
    },
});

export default booksSlice.reducer;

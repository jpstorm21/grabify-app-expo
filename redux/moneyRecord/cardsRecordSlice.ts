import { createAction, createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { createCardsRecord } from '../../services';
import type { RootState } from '../store';

export const createCardsRecordThunk = createAsyncThunk(
    'moneyRecordCards/createCardsRecord',
    async (payload: CardsRecordPayload) => {
        return await createCardsRecord(payload);
    },
);

export interface CardsRecordState {
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: Error | null;
    message: string | null;
}

const initialState: CardsRecordState = {
    status: 'idle',
    error: null,
    message: null,
};

export const resetState = createAction('moneyRecordCards/resetState');
export const clearError = createAction('moneyRecordCards/clearError');
export const clearMessage = createAction('moneyRecordCards/clearMessage');
export const clearStatus = createAction('moneyRecordCards/clearStatus');

export const cardsRecordSlice = createSlice({
    name: 'moneyRecordCards',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createCardsRecordThunk.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(
                createCardsRecordThunk.fulfilled,
                (state, action: PayloadAction<ApiResponse<{ message: string }>>) => {
                    const { payload } = action;
                    state.status = 'succeeded';
                    state.message = payload.message;
                    state.error = null;
                },
            )
            .addCase(createCardsRecordThunk.rejected, (state, { error }) => {
                state.error = error as Error;
                state.status = 'failed';
            });
        builder.addCase(resetState, (state) => {
            state.status = 'idle';
            state.error = null;
        });
        builder.addCase(clearError, (state) => {
            state.error = null;
        });
        builder.addCase(clearMessage, (state) => {
            state.message = null;
        });
        builder.addCase(clearStatus, (state) => {
            state.status = 'idle';
        });
    },
});

export const cardsRecordState = (state: RootState) => state.moneyRecordCards;
export const cardsRecordReducer = cardsRecordSlice.reducer;

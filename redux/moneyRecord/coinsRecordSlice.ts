import { createAction, createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { createCoinsRecord } from '../../services';
import type { RootState } from '../store';

export const createCoinsRecordThunk = createAsyncThunk(
    'moneyRecordCoins/createCoinsRecord',
    async (payload: CoinsRecordPayload) => {
        return await createCoinsRecord(payload);
    },
);

export interface CoinsRecordState {
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: Error | null;
    message: string | null;
}

const initialState: CoinsRecordState = {
    status: 'idle',
    error: null,
    message: null,
};

export const resetState = createAction('moneyRecordCoins/resetState');
export const clearError = createAction('moneyRecordCoins/clearError');
export const clearMessage = createAction('moneyRecordCoins/clearMessage');
export const clearStatus = createAction('moneyRecordCoins/clearStatus');

export const coinsRecordSlice = createSlice({
    name: 'moneyRecordCoins',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createCoinsRecordThunk.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(
                createCoinsRecordThunk.fulfilled,
                (state, action: PayloadAction<ApiResponse<{ message: string }>>) => {
                    const { payload } = action;
                    state.status = 'succeeded';
                    state.message = payload.message;
                    state.error = null;
                },
            )
            .addCase(createCoinsRecordThunk.rejected, (state, { error }) => {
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

export const coinsRecordState = (state: RootState) => state.moneyRecordCoins;
export const coinsRecordReducer = coinsRecordSlice.reducer;

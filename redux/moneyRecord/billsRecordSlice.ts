import { createAction, createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { createBillsRecord } from '../../services';
import type { RootState } from '../store';

export const createBillsRecordThunk = createAsyncThunk(
    'moneyRecordBills/createBillsRecord',
    async (payload: BillsRecordPayload) => {
        return await createBillsRecord(payload);
    },
);

export interface BillsRecordState {
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: Error | null;
    message: string | null;
}

const initialState: BillsRecordState = {
    status: 'idle',
    error: null,
    message: null,
};

export const resetState = createAction('moneyRecordBills/resetState');
export const clearError = createAction('moneyRecordBills/clearError');
export const clearMessage = createAction('moneyRecordBills/clearMessage');
export const clearStatus = createAction('moneyRecordBills/clearStatus');

export const billsRecordSlice = createSlice({
    name: 'moneyRecordBills',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createBillsRecordThunk.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(
                createBillsRecordThunk.fulfilled,
                (state, action: PayloadAction<ApiResponse<{ message: string }>>) => {
                    const { payload } = action;
                    state.status = 'succeeded';
                    state.message = payload.message;
                    state.error = null;
                },
            )
            .addCase(createBillsRecordThunk.rejected, (state, { error }) => {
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

export const billsRecordState = (state: RootState) => state.moneyRecordBills;
export const billsRecordReducer = billsRecordSlice.reducer;

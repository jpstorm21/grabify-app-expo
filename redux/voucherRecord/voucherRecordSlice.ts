import { createAction, createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { createVoucherRecord } from '../../services';
import type { RootState } from '../store';

export const createVoucherRecordThunk = createAsyncThunk(
    'voucherRecord/createVoucherRecord',
    async (payload: VoucherRecordPayload) => {
        return await createVoucherRecord(payload);
    },
);

export interface VoucherRecordState {
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: Error | null;
    message: string | null;
}

const initialState: VoucherRecordState = {
    status: 'idle',
    error: null,
    message: null,
};

export const resetState = createAction('voucherRecord/resetState');
export const clearError = createAction('voucherRecord/clearError');
export const clearMessage = createAction('voucherRecord/clearMessage');
export const clearStatus = createAction('voucherRecord/clearStatus');

export const voucherRecordSlice = createSlice({
    name: 'voucherRecord',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(createVoucherRecordThunk.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(
                createVoucherRecordThunk.fulfilled,
                (state, action: PayloadAction<ApiResponse<{ message: string }>>) => {
                    const { payload } = action;
                    state.status = 'succeeded';
                    state.message = payload.message;
                    state.error = null;
                },
            )
            .addCase(createVoucherRecordThunk.rejected, (state, { error }) => {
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

export const voucherRecordState = (state: RootState) => state.voucherRecord;
export const voucherRecordReducer = voucherRecordSlice.reducer;

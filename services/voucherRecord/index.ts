import { clientBackend } from '../../config';

export const createVoucherRecord = async (
    payload: VoucherRecordPayload,
): Promise<ApiResponse<{ message: string }>> => {
    return await clientBackend.post('voucher-record', payload);
};

import { clientBackend } from '../../config';

export const createCoinsRecord = async (
    payload: CoinsRecordPayload,
): Promise<ApiResponse<{ message: string }>> => {
    return await clientBackend.post('money-record/coins', payload);
};

export const createBillsRecord = async (
    payload: BillsRecordPayload,
): Promise<ApiResponse<{ message: string }>> => {
    return await clientBackend.post('money-record/bills', payload);
};

export const createCardsRecord = async (
    payload: CardsRecordPayload,
): Promise<ApiResponse<{ message: string }>> => {
    return await clientBackend.post('money-record/cards', payload);
};

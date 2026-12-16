interface VoucherRecordPayload {
    warehouseId: number;
    code: string;
    amount: number;
    date: string;
    comment?: string;
    author: string;
}

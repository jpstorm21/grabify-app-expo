interface CoinsRecordPayload {
    warehouseId: number;
    coinAccepted: number;
    coinChanged: number;
    quantity500: number;
    quantity100: number;
    expectedDrawer: number;
    loads500: number;
    loads100: number;
    author: string;
    date: string;
}

interface BillsRecordPayload {
    warehouseId: number;
    billAccepted: number;
    billsQuantity: number;
    bills1000: number;
    bills2000: number;
    bills5000: number;
    bills10000: number;
    author: string;
    date: string;
}

interface CardsRecordPayload {
    warehouseId: number;
    accumulatedAmount: number;
    author: string;
    date: string;
}

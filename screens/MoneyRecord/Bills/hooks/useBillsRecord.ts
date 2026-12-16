import type { AmountFieldConfig } from '@/components';
import { billsRecordState, createBillsRecordThunk } from '@/redux/moneyRecord/billsRecordSlice';
import { useAppSelector } from '@/redux/store/hooks';
import { useMoneyRecordForm } from '../../hooks/useMoneyRecordForm';

export const BILL_FIELDS: AmountFieldConfig[] = [
    { key: 'billAccepted', label: 'Bill Accepted' },
    { key: 'billsQuantity', label: 'Q Billetes', format: 'quantity' },
    { key: 'bills1000', label: 'Billetes $1.000' },
    { key: 'bills2000', label: 'Billetes $2.000' },
    { key: 'bills5000', label: 'Billetes $5.000' },
    { key: 'bills10000', label: 'Billetes $10.000', format: 'quantity' },
];

export const useBillsRecord = () => {
    const { status } = useAppSelector(billsRecordState);
    const isBillsRecordLoading = status === 'loading';

    const form = useMoneyRecordForm<BillsRecordPayload>({
        fields: BILL_FIELDS,
        confirmTitle: 'Confirmar registro',
        confirmMessage: '¿Estás seguro de que deseas ingresar este registro de billetes?',
        successMessage: 'Registro de billetes realizado correctamente',
        errorMessage: 'Error al realizar el registro de billetes',
        submitThunk: createBillsRecordThunk,
        buildPayload: (values, context) => ({
            warehouseId: context.warehouseId,
            billAccepted: values.billAccepted,
            billsQuantity: values.billsQuantity,
            bills1000: values.bills1000,
            bills2000: values.bills2000,
            bills5000: values.bills5000,
            bills10000: values.bills10000,
            author: context.author,
            date: context.date,
        }),
    });

    return { ...form, isBillsRecordLoading };
};

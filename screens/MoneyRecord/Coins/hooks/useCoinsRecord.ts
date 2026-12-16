import type { AmountFieldConfig } from '@/components';
import { coinsRecordState, createCoinsRecordThunk } from '@/redux/moneyRecord/coinsRecordSlice';
import { useAppSelector } from '@/redux/store/hooks';
import { useMoneyRecordForm } from '../../hooks/useMoneyRecordForm';

export const COIN_FIELDS: AmountFieldConfig[] = [
    { key: 'coinAccepted', label: 'Coin Accepted' },
    { key: 'coinChanged', label: 'Coin Changed' },
    { key: 'quantity500', label: 'Cantidad 500Q', format: 'quantity' },
    { key: 'quantity100', label: 'Cantidad 100Q', format: 'quantity' },
    { key: 'expectedDrawer', label: 'Gaveta Esperada' },
    { key: 'loads500', label: 'Cargas 500Q', format: 'quantity' },
    { key: 'loads100', label: 'Cargas 100Q', format: 'quantity' },
];

export const useCoinsRecord = () => {
    const { status } = useAppSelector(coinsRecordState);
    const isCoinsRecordLoading = status === 'loading';

    const form = useMoneyRecordForm<CoinsRecordPayload>({
        fields: COIN_FIELDS,
        confirmTitle: 'Confirmar registro',
        confirmMessage: '¿Estás seguro de que deseas ingresar este registro de monedas?',
        successMessage: 'Registro de monedas realizado correctamente',
        errorMessage: 'Error al realizar el registro de monedas',
        submitThunk: createCoinsRecordThunk,
        buildPayload: (values, context) => ({
            warehouseId: context.warehouseId,
            coinAccepted: values.coinAccepted,
            coinChanged: values.coinChanged,
            quantity500: values.quantity500,
            quantity100: values.quantity100,
            expectedDrawer: values.expectedDrawer,
            loads500: values.loads500,
            loads100: values.loads100,
            author: context.author,
            date: context.date,
        }),
    });

    return { ...form, isCoinsRecordLoading };
};

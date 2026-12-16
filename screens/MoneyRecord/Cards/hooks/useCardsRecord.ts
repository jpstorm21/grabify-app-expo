import type { AmountFieldConfig } from '@/components';
import { cardsRecordState, createCardsRecordThunk } from '@/redux/moneyRecord/cardsRecordSlice';
import { useAppSelector } from '@/redux/store/hooks';
import { useMoneyRecordForm } from '../../hooks/useMoneyRecordForm';

export const CARD_FIELDS: AmountFieldConfig[] = [
    { key: 'accumulatedAmount', label: 'Monto acumulado Tarjeta' },
];

export const useCardsRecord = () => {
    const { status } = useAppSelector(cardsRecordState);
    const isCardsRecordLoading = status === 'loading';

    const form = useMoneyRecordForm<CardsRecordPayload>({
        fields: CARD_FIELDS,
        confirmTitle: 'Confirmar registro',
        confirmMessage: '¿Estás seguro de que deseas ingresar este registro de tarjeta?',
        successMessage: 'Registro de tarjeta realizado correctamente',
        errorMessage: 'Error al realizar el registro de tarjeta',
        submitThunk: createCardsRecordThunk,
        buildPayload: (values, context) => ({
            warehouseId: context.warehouseId,
            accumulatedAmount: values.accumulatedAmount,
            author: context.author,
            date: context.date,
        }),
    });

    return { ...form, isCardsRecordLoading };
};

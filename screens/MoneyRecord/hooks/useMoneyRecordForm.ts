import { router } from 'expo-router';
import { useFormik } from 'formik';
import { Alert } from 'react-native';
import * as Yup from 'yup';

import type { AmountFieldConfig } from '@/components';
import { notify } from '@/lib/toast';
import { authState } from '@/redux/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { useWarehouseSelection } from './useWarehouseSelection';

type NumericFormValues = Record<string, number | ''>;

interface MoneyRecordFormContext {
    warehouseId: number;
    author: string;
    date: string;
}

interface UseMoneyRecordFormParams<TPayload> {
    fields: readonly AmountFieldConfig[];
    confirmTitle: string;
    confirmMessage: string;
    successMessage: string;
    errorMessage: string;
    submitThunk: (payload: TPayload) => any;
    buildPayload: (values: Record<string, number>, context: MoneyRecordFormContext) => TPayload;
}

const buildValidationSchema = (fields: readonly AmountFieldConfig[]) =>
    Yup.object(
        Object.fromEntries(
            fields.map((field) => [
                field.key,
                Yup.number()
                    .transform((value, originalValue) => (originalValue === '' ? undefined : value))
                    .typeError('Debe ser un número')
                    .required('Campo requerido')
                    .moreThan(0, 'Debe ser mayor a 0'),
            ]),
        ),
    );

export const useMoneyRecordForm = <TPayload>({
    fields,
    confirmTitle,
    confirmMessage,
    successMessage,
    errorMessage,
    submitThunk,
    buildPayload,
}: UseMoneyRecordFormParams<TPayload>) => {
    const dispatch = useAppDispatch();
    const { user } = useAppSelector(authState);
    const warehouseSelection = useWarehouseSelection();

    const initialValues: NumericFormValues = Object.fromEntries(
        fields.map((field) => [field.key, '']),
    );

    const formik = useFormik({
        initialValues,
        validationSchema: buildValidationSchema(fields),
        onSubmit: (values, { resetForm }) => {
            if (!warehouseSelection.selectedWarehouse) {
                Alert.alert('Error', 'Debes seleccionar una bodega');
                return;
            }

            Alert.alert(confirmTitle, confirmMessage, [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Confirmar',
                    onPress: async () => {
                        const payload = buildPayload(values as Record<string, number>, {
                            warehouseId: warehouseSelection.selectedWarehouse as number,
                            author: user?.name || '',
                            date: new Date().toISOString(),
                        });

                        const result = await dispatch(submitThunk(payload));
                        if (result.meta.requestStatus === 'fulfilled') {
                            notify.success(successMessage);
                            resetForm();
                            warehouseSelection.clearWarehouse();
                            router.push('/(tabs)/(stack)/money-record');
                        } else {
                            notify.error(errorMessage);
                        }
                    },
                },
            ]);
        },
    });

    return { ...warehouseSelection, formik, fields };
};

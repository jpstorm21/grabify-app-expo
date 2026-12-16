import { router } from 'expo-router';
import { useFormik } from 'formik';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import * as Yup from 'yup';

import { notify } from '@/lib/toast';
import { authState } from '@/redux/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import {
    createVoucherRecordThunk,
    voucherRecordState,
} from '@/redux/voucherRecord/voucherRecordSlice';
import { fecthWarehousesThunk, warehouseState } from '@/redux/warehouse/warehouseSlice';
import { WAREHOUSE_TYPE } from '@/utils/warehouse';

interface VoucherAmountFormValues {
    amount: number | '';
}

const amountValidationSchema = Yup.object({
    amount: Yup.number()
        .transform((value, originalValue) => (originalValue === '' ? undefined : value))
        .typeError('Debe ser un número')
        .required('El monto es requerido')
        .moreThan(0, 'El monto debe ser mayor a 0'),
});

export const useVoucherRecord = () => {
    const dispatch = useAppDispatch();
    const { status: warehousesStatus, options: warehousesOptions } = useAppSelector(warehouseState);
    const { user } = useAppSelector(authState);
    const { status: voucherRecordStatus } = useAppSelector(voucherRecordState);

    const isLoading = warehousesStatus === 'loading';
    const isVoucherRecordLoading = voucherRecordStatus === 'loading';

    const [selectedWarehouse, setSelectedWarehouse] = useState<number | null>(null);
    const [warehouseInput, setWarehouseInput] = useState('');
    const [showWarehouseDropdown, setShowWarehouseDropdown] = useState(false);
    const [code, setCode] = useState('');
    const [selectedDate, setSelectedDate] = useState<Date>(new Date());
    const [comment, setComment] = useState('');
    const [showScanner, setShowScanner] = useState(false);

    const amountFormik = useFormik<VoucherAmountFormValues>({
        initialValues: { amount: '' },
        validationSchema: amountValidationSchema,
        onSubmit: () => {},
    });

    useEffect(() => {
        (async () => {
            await dispatch(
                fecthWarehousesThunk([
                    WAREHOUSE_TYPE.WAREHOUSE,
                    WAREHOUSE_TYPE.TRANSPORT,
                    WAREHOUSE_TYPE.VENDING,
                ]),
            );
        })();
    }, [dispatch]);

    const filteredWarehouses = warehousesOptions.filter((warehouse) =>
        warehouse.name.toLowerCase().includes(warehouseInput.toLowerCase()),
    );

    const handleWarehouseSelect = (warehouse: { id: number; name: string }) => {
        setSelectedWarehouse(warehouse.id);
        setWarehouseInput(warehouse.name);
        setShowWarehouseDropdown(false);
    };

    const clearWarehouse = () => {
        setSelectedWarehouse(null);
        setWarehouseInput('');
    };

    const handleCodeScanned = (scannedCode: string) => {
        setCode(scannedCode);
        setShowScanner(false);
    };

    const clearAll = () => {
        clearWarehouse();
        setCode('');
        amountFormik.resetForm();
        setSelectedDate(new Date());
        setComment('');
        setShowScanner(false);
    };

    const handleConfirm = async () => {
        if (!selectedWarehouse) {
            Alert.alert('Error', 'Debes seleccionar una bodega');
            return;
        }

        if (!code.trim()) {
            Alert.alert('Error', 'Debes ingresar o escanear el código del voucher');
            return;
        }

        const errors = await amountFormik.validateForm();
        amountFormik.setTouched({ amount: true });

        if (errors.amount) {
            Alert.alert('Error', errors.amount);
            return;
        }

        const parsedAmount = amountFormik.values.amount as number;

        Alert.alert('Confirmar registro', '¿Estás seguro de que deseas registrar este voucher?', [
            {
                text: 'Cancelar',
                style: 'cancel',
            },
            {
                text: 'Confirmar',
                onPress: async () => {
                    const voucherRecordData: VoucherRecordPayload = {
                        warehouseId: selectedWarehouse,
                        code: code.trim(),
                        amount: parsedAmount,
                        date: selectedDate.toISOString(),
                        comment: comment || undefined,
                        author: user?.name || '',
                    };

                    const result = await dispatch(createVoucherRecordThunk(voucherRecordData));
                    if (result.meta.requestStatus === 'fulfilled') {
                        notify.success('Registro de voucher realizado correctamente');
                        clearAll();
                        router.push('/(tabs)/home');
                    } else {
                        notify.error('Error al realizar el registro de voucher');
                    }
                },
            },
        ]);
    };

    return {
        isLoading,
        isVoucherRecordLoading,
        selectedWarehouse,
        warehouseInput,
        setWarehouseInput,
        showWarehouseDropdown,
        setShowWarehouseDropdown,
        filteredWarehouses,
        handleWarehouseSelect,
        clearWarehouse,
        code,
        setCode,
        amountFormik,
        selectedDate,
        setSelectedDate,
        comment,
        setComment,
        showScanner,
        setShowScanner,
        handleCodeScanned,
        handleConfirm,
    };
};

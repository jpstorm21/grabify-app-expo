import { useEffect, useState } from 'react';

import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { fecthWarehousesThunk, warehouseState } from '@/redux/warehouse/warehouseSlice';
import { WAREHOUSE_TYPE } from '@/utils/warehouse';

export const useWarehouseSelection = () => {
    const dispatch = useAppDispatch();
    const { status, options } = useAppSelector(warehouseState);

    const isLoading = status === 'loading';

    const [selectedWarehouse, setSelectedWarehouse] = useState<number | null>(null);
    const [warehouseInput, setWarehouseInput] = useState('');
    const [showWarehouseDropdown, setShowWarehouseDropdown] = useState(false);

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

    const filteredWarehouses = options.filter((warehouse) =>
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

    return {
        isLoading,
        selectedWarehouse,
        warehouseInput,
        setWarehouseInput,
        showWarehouseDropdown,
        setShowWarehouseDropdown,
        filteredWarehouses,
        handleWarehouseSelect,
        clearWarehouse,
    };
};

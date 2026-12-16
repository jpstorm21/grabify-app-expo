import React from 'react';
import { ScrollView } from 'react-native';
import { Button, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AmountFieldsList, Loading, WarehouseSelector } from '@/components';
import { globalStyles } from '@/constants';

import { useCoinsRecord } from './hooks/useCoinsRecord';
import { styles } from './styles';

export const MoneyRecordCoinsScreen: React.FC = () => {
    const theme = useTheme();
    const {
        isLoading,
        isCoinsRecordLoading,
        selectedWarehouse,
        warehouseInput,
        setWarehouseInput,
        showWarehouseDropdown,
        setShowWarehouseDropdown,
        filteredWarehouses,
        handleWarehouseSelect,
        clearWarehouse,
        fields,
        formik,
    } = useCoinsRecord();

    const handleWarehouseFocus = () => {
        setShowWarehouseDropdown(true);
    };

    const handleWarehouseBlur = () => {
        setTimeout(() => setShowWarehouseDropdown(false), 200);
    };

    return (
        <SafeAreaView style={globalStyles.container}>
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                keyboardShouldPersistTaps="always"
            >
                <WarehouseSelector
                    value={warehouseInput}
                    onChangeText={(text) => {
                        setWarehouseInput(text);
                        setShowWarehouseDropdown(true);
                    }}
                    onFocus={handleWarehouseFocus}
                    onBlur={handleWarehouseBlur}
                    onSelect={handleWarehouseSelect}
                    onClear={clearWarehouse}
                    showDropdown={showWarehouseDropdown}
                    filteredWarehouses={filteredWarehouses}
                />
                {selectedWarehouse !== null && (
                    <AmountFieldsList
                        fields={fields}
                        values={formik.values}
                        errors={formik.errors as Record<string, string | undefined>}
                        touched={formik.touched as Record<string, boolean | undefined>}
                        onChange={(key, value) => formik.setFieldValue(key, value)}
                        onBlur={(key) => formik.setFieldTouched(key, true)}
                    />
                )}
                {selectedWarehouse !== null && (
                    <Button
                        mode="contained"
                        onPress={() => formik.handleSubmit()}
                        style={styles.confirmButton}
                        buttonColor={theme.colors.primary}
                    >
                        Ingresar Registro
                    </Button>
                )}
            </ScrollView>
            {(isLoading || isCoinsRecordLoading) && <Loading />}
        </SafeAreaView>
    );
};

export default MoneyRecordCoinsScreen;

import React from 'react';
import { ScrollView, View } from 'react-native';
import { Button, IconButton, TextInput, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
    AmountField,
    BarcodeScannerModal,
    DateSelector,
    Loading,
    WarehouseSelector,
} from '@/components';
import { globalStyles } from '@/constants';

import { useVoucherRecord } from './hooks/useVoucherRecord';
import { styles } from './styles';

export const VoucherRecordScreen: React.FC = () => {
    const theme = useTheme();
    const {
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
    } = useVoucherRecord();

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
                    <View style={styles.codeRow}>
                        <TextInput
                            label="Código de Voucher"
                            value={code}
                            onChangeText={setCode}
                            mode="outlined"
                            autoCapitalize="none"
                            style={styles.codeInput}
                        />
                        <IconButton
                            icon="barcode-scan"
                            mode="contained"
                            iconColor={theme.colors.onPrimary}
                            containerColor={theme.colors.primary}
                            onPress={() => setShowScanner(true)}
                        />
                    </View>
                )}
                {selectedWarehouse !== null && (
                    <AmountField
                        label="Monto"
                        value={amountFormik.values.amount}
                        onChangeValue={(value) => amountFormik.setFieldValue('amount', value)}
                        onBlur={() => amountFormik.setFieldTouched('amount', true)}
                        error={amountFormik.errors.amount}
                        touched={amountFormik.touched.amount}
                    />
                )}
                {selectedWarehouse !== null && (
                    <DateSelector
                        value={selectedDate.toISOString()}
                        onDateChange={setSelectedDate}
                    />
                )}
                {selectedWarehouse !== null && (
                    <TextInput
                        label="Comentario (opcional)"
                        value={comment}
                        onChangeText={setComment}
                        mode="outlined"
                        multiline
                        numberOfLines={3}
                        style={styles.input}
                    />
                )}
                {selectedWarehouse !== null && code !== '' && amountFormik.values.amount !== '' && (
                    <Button
                        mode="contained"
                        onPress={handleConfirm}
                        style={styles.confirmButton}
                        buttonColor={theme.colors.primary}
                    >
                        Confirmar
                    </Button>
                )}
            </ScrollView>
            <BarcodeScannerModal
                visible={showScanner}
                onDismiss={() => setShowScanner(false)}
                onScan={handleCodeScanned}
            />
            {(isLoading || isVoucherRecordLoading) && <Loading />}
        </SafeAreaView>
    );
};

export default VoucherRecordScreen;

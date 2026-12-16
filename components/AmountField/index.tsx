import React from 'react';
import { View } from 'react-native';
import { HelperText, TextInput } from 'react-native-paper';

import { formatCLP, formatQuantity, parseCLPInput } from '@/utils/price';
import { styles } from './styles';

export type AmountFieldFormat = 'currency' | 'quantity';

interface AmountFieldProps {
    label: string;
    value: number | '';
    onChangeValue: (value: number | '') => void;
    onBlur?: () => void;
    error?: string;
    touched?: boolean;
    format?: AmountFieldFormat;
}

export const AmountField: React.FC<AmountFieldProps> = ({
    label,
    value,
    onChangeValue,
    onBlur,
    error,
    touched,
    format = 'currency',
}) => {
    const displayValue =
        value === '' ? '' : format === 'currency' ? formatCLP(value) : formatQuantity(value);
    const hasError = Boolean(touched && error);

    return (
        <View style={styles.container}>
            <TextInput
                label={label}
                value={displayValue}
                onChangeText={(text) => onChangeValue(parseCLPInput(text))}
                onBlur={onBlur}
                mode="outlined"
                keyboardType="numeric"
                error={hasError}
                style={styles.input}
            />
            {hasError && (
                <HelperText type="error" visible>
                    {error}
                </HelperText>
            )}
        </View>
    );
};

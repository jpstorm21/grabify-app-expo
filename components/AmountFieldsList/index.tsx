import React from 'react';

import { AmountField, type AmountFieldFormat } from '@/components/AmountField';

export interface AmountFieldConfig {
    key: string;
    label: string;
    format?: AmountFieldFormat;
}

interface AmountFieldsListProps {
    fields: readonly AmountFieldConfig[];
    values: Record<string, number | ''>;
    errors: Record<string, string | undefined>;
    touched: Record<string, boolean | undefined>;
    onChange: (key: string, value: number | '') => void;
    onBlur: (key: string) => void;
}

export const AmountFieldsList: React.FC<AmountFieldsListProps> = ({
    fields,
    values,
    errors,
    touched,
    onChange,
    onBlur,
}) => (
    <>
        {fields.map((field) => (
            <AmountField
                key={field.key}
                label={field.label}
                format={field.format}
                value={values[field.key] ?? ''}
                onChangeValue={(value) => onChange(field.key, value)}
                onBlur={() => onBlur(field.key)}
                error={errors[field.key]}
                touched={touched[field.key]}
            />
        ))}
    </>
);

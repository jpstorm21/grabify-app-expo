export const formatCLP = (amount: number) =>
    new Intl.NumberFormat('es-CL', {
        style: 'currency',
        currency: 'CLP',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);

export const formatQuantity = (amount: number) =>
    new Intl.NumberFormat('es-CL', {
        maximumFractionDigits: 0,
    }).format(amount);

export const parseCLPInput = (value: string): number | '' => {
    const digits = value.replace(/\D/g, '');
    return digits ? Number(digits) : '';
};

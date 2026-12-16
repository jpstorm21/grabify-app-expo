import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { IconButton, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { globalColors, globalStyles } from '@/constants';
import { authState } from '@/redux/auth/authSlice';
import { useAppSelector } from '@/redux/store/hooks';
import { styles } from './styles';

interface HomeOption {
    key: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    route: string;
    adminOnly?: boolean;
}

const HOME_OPTIONS: HomeOption[] = [
    {
        key: 'purchase-load',
        title: 'Carga de Compra',
        description:
            'Genera un movimiento de stock a una bodega en base a lo que se compró de proveedores',
        icon: 'cart-plus',
        color: globalColors.primary,
        route: '/(tabs)/(stack)/purchase-load',
        adminOnly: true,
    },
    {
        key: 'stock-movement',
        title: 'Movimiento de Stock',
        description:
            'Sacar stock de bodega para el transporte o del transporte a una máquina vending',
        icon: 'package-variant',
        color: globalColors.secondary,
        route: '/(tabs)/(stack)/stock-movement',
    },
    {
        key: 'money-record',
        title: 'Registro de Dinero',
        description: 'Registra el dinero recaudado en una bodega, transporte o máquina vending',
        icon: 'cash-multiple',
        color: globalColors.accent,
        route: '/(tabs)/(stack)/money-record',
    },
    {
        key: 'voucher-record',
        title: 'Registro de Voucher',
        description: 'Registra un voucher recibido en una bodega, transporte o máquina vending',
        icon: 'receipt',
        color: globalColors.tertiary,
        route: '/(tabs)/(stack)/voucher-record',
    },
];

export const HomeScreen: React.FC = () => {
    const router = useRouter();
    const theme = useTheme();

    const { user } = useAppSelector(authState);
    const isAdmin = user?.type === 'admin';

    const visibleOptions = HOME_OPTIONS.filter((option) => !option.adminOnly || isAdmin);

    const [selectedKey, setSelectedKey] = useState<string | null>(null);
    const selectedOption = visibleOptions.find((option) => option.key === selectedKey) ?? null;

    return (
        <SafeAreaView style={globalStyles.container}>
            <View style={styles.content}>
                <View style={styles.headerSection}>
                    <Text
                        variant="headlineMedium"
                        style={[styles.selectOptionText, { color: globalColors.text }]}
                    >
                        Seleccione una opción
                    </Text>
                </View>
                <View style={styles.cardsContainer}>
                    {visibleOptions.map((option) => (
                        <Pressable
                            key={option.key}
                            onPress={() => setSelectedKey(option.key)}
                            style={({ pressed }) => [
                                styles.optionCard,
                                { backgroundColor: theme.colors.surface },
                                selectedKey === option.key && [
                                    styles.optionCardSelected,
                                    { borderColor: option.color },
                                ],
                                pressed && styles.optionCardPressed,
                            ]}
                        >
                            <View
                                style={[
                                    styles.iconContainer,
                                    { backgroundColor: option.color + '20' },
                                ]}
                            >
                                <IconButton
                                    icon={option.icon}
                                    size={22}
                                    iconColor={option.color}
                                    style={styles.cardIcon}
                                />
                            </View>
                            <Text
                                variant="titleSmall"
                                style={[styles.cardTitle, { color: globalColors.text }]}
                            >
                                {option.title}
                            </Text>
                        </Pressable>
                    ))}
                </View>
                {selectedOption ? (
                    <View
                        style={[
                            styles.detailBox,
                            {
                                backgroundColor: theme.colors.surface,
                                borderColor: selectedOption.color,
                            },
                        ]}
                    >
                        <View style={styles.detailHeader}>
                            <View
                                style={[
                                    styles.detailIconContainer,
                                    { backgroundColor: selectedOption.color + '20' },
                                ]}
                            >
                                <IconButton
                                    icon={selectedOption.icon}
                                    size={26}
                                    iconColor={selectedOption.color}
                                    style={styles.cardIcon}
                                />
                            </View>
                            <Text
                                variant="titleLarge"
                                style={[styles.detailTitle, { color: globalColors.text }]}
                            >
                                {selectedOption.title}
                            </Text>
                        </View>
                        <Text
                            variant="bodyMedium"
                            style={[
                                styles.detailDescription,
                                { color: globalColors.textSecondary },
                            ]}
                        >
                            {selectedOption.description}
                        </Text>
                        <Pressable onPress={() => router.push(selectedOption.route as never)}>
                            <Text
                                variant="labelLarge"
                                style={[styles.detailAction, { color: selectedOption.color }]}
                            >
                                Iniciar →
                            </Text>
                        </Pressable>
                    </View>
                ) : (
                    <View style={styles.detailPlaceholder}>
                        <Text
                            variant="bodyMedium"
                            style={[
                                styles.detailPlaceholderText,
                                { color: globalColors.textSecondary },
                            ]}
                        >
                            Toca una opción para ver más detalles
                        </Text>
                    </View>
                )}
            </View>
        </SafeAreaView>
    );
};

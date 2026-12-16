import { useRouter } from 'expo-router';
import React from 'react';
import { Pressable, View } from 'react-native';
import { IconButton, Text, useTheme } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

import { globalColors, globalStyles } from '@/constants';
import { styles } from './styles';

interface MoneyRecordOption {
    key: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    route: string;
}

const MONEY_RECORD_OPTIONS: MoneyRecordOption[] = [
    {
        key: 'coins',
        title: 'Monedas',
        description:
            'Registra el conteo de monedas aceptadas, cambio, cantidades y cargas de la máquina',
        icon: 'cash-multiple',
        color: globalColors.accent,
        route: '/(tabs)/(stack)/money-record/coins',
    },
    {
        key: 'bills',
        title: 'Billetes',
        description: 'Registra el conteo de billetes aceptados y por denominación',
        icon: 'cash',
        color: globalColors.secondary,
        route: '/(tabs)/(stack)/money-record/bills',
    },
    {
        key: 'cards',
        title: 'Tarjetas',
        description: 'Registra el monto acumulado de pagos con tarjeta',
        icon: 'credit-card-outline',
        color: globalColors.tertiary,
        route: '/(tabs)/(stack)/money-record/cards',
    },
];

export const MoneyRecordScreen: React.FC = () => {
    const router = useRouter();
    const theme = useTheme();

    return (
        <SafeAreaView style={globalStyles.container}>
            <View style={styles.content}>
                <View style={styles.headerSection}>
                    <Text
                        variant="headlineMedium"
                        style={[styles.selectOptionText, { color: globalColors.text }]}
                    >
                        Seleccione una sección
                    </Text>
                </View>
                <View style={styles.cardsContainer}>
                    {MONEY_RECORD_OPTIONS.map((option) => (
                        <Pressable
                            key={option.key}
                            onPress={() => router.push(option.route as never)}
                            style={({ pressed }) => [
                                styles.optionCard,
                                { backgroundColor: theme.colors.surface },
                                pressed && styles.optionCardPressed,
                            ]}
                        >
                            <View style={styles.cardHeader}>
                                <View
                                    style={[
                                        styles.iconContainer,
                                        { backgroundColor: option.color + '20' },
                                    ]}
                                >
                                    <IconButton
                                        icon={option.icon}
                                        size={32}
                                        iconColor={option.color}
                                        style={styles.cardIcon}
                                    />
                                </View>
                                <Text
                                    variant="titleLarge"
                                    style={[styles.cardTitle, { color: globalColors.text }]}
                                >
                                    {option.title}
                                </Text>
                            </View>
                            <Text
                                variant="bodyMedium"
                                style={[
                                    styles.cardDescription,
                                    { color: globalColors.textSecondary },
                                ]}
                            >
                                {option.description}
                            </Text>
                            <View style={styles.cardFooter}>
                                <Text
                                    variant="labelMedium"
                                    style={[styles.cardActionText, { color: option.color }]}
                                >
                                    Iniciar →
                                </Text>
                            </View>
                        </Pressable>
                    ))}
                </View>
            </View>
        </SafeAreaView>
    );
};

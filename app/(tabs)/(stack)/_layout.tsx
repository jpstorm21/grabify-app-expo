import { Stack } from 'expo-router';
import React from 'react';
import { Image } from 'react-native';

import { BackButton } from '@/components';
import { globalColors } from '@/constants';

export default function StackLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: true,
                headerLeft: () => (
                    <BackButton
                        resolveRoute={(currentSegment) => {
                            if (currentSegment === 'account-info') {
                                return '/(tabs)/profile';
                            }
                            if (
                                currentSegment === 'purchase-load' ||
                                currentSegment === 'stock-movement' ||
                                currentSegment === 'voucher-record'
                            ) {
                                return '/(tabs)/home';
                            }
                            return null;
                        }}
                    />
                ),
                headerTitle: () => (
                    <Image
                        source={require('../../../assets/brand-logo.png')}
                        style={{ width: 150, height: 80, maxWidth: 150, maxHeight: 80 }}
                        resizeMode="contain"
                    />
                ),
                headerStyle: {
                    backgroundColor: globalColors.disabled,
                },
                headerTitleAlign: 'center',
            }}
        >
            <Stack.Screen name="purchase-load" />
            <Stack.Screen name="stock-movement" />
            <Stack.Screen name="money-record" options={{ headerShown: false }} />
            <Stack.Screen name="voucher-record" />
            <Stack.Screen name="account-info" />
        </Stack>
    );
}

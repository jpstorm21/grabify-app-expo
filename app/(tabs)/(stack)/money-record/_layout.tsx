import { Stack } from 'expo-router';
import React from 'react';
import { Image } from 'react-native';

import { BackButton } from '@/components';
import { globalColors } from '@/constants';

export default function MoneyRecordStackLayout() {
    return (
        <Stack
            screenOptions={{
                headerShown: true,
                headerLeft: () => (
                    <BackButton
                        resolveRoute={(currentSegment) => {
                            if (currentSegment === 'money-record') {
                                return '/(tabs)/home';
                            }
                            if (['coins', 'bills', 'cards'].includes(currentSegment)) {
                                return '/(tabs)/(stack)/money-record';
                            }
                            return null;
                        }}
                    />
                ),
                headerTitle: () => (
                    <Image
                        source={require('../../../../assets/brand-logo.png')}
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
            <Stack.Screen name="index" />
            <Stack.Screen name="coins" />
            <Stack.Screen name="bills" />
            <Stack.Screen name="cards" />
        </Stack>
    );
}

import { useRouter, useSegments } from 'expo-router';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { IconButton } from 'react-native-paper';

import { globalColors } from '@/constants';

interface BackButtonProps {
    resolveRoute: (currentSegment: string) => string | null;
}

export const BackButton: React.FC<BackButtonProps> = ({ resolveRoute }) => {
    const router = useRouter();
    const segments = useSegments();

    const handleBack = () => {
        const currentSegment = segments[segments.length - 1];
        const targetRoute = resolveRoute(currentSegment);

        if (targetRoute) {
            router.push(targetRoute as never);
        } else {
            router.back();
        }
    };

    return (
        <TouchableOpacity onPress={handleBack} style={{ marginLeft: -8 }}>
            <IconButton icon="arrow-left" iconColor={globalColors.text} size={24} />
        </TouchableOpacity>
    );
};

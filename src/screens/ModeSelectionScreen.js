import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    StatusBar,
    ScrollView,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../constants/theme.js';

const { width, height } = Dimensions.get('window');

const ModeSelectionScreen = ({ navigation }) => {
    const [selectedMode, setSelectedMode] = useState(null);
    const [scaleAnim] = useState(new Animated.Value(1));

    const modes = [
        {
            id: 'roommate',
            title: 'Find Roommate',
            emoji: '🧍',
            description: 'Looking for someone to share your flat',
            gradient: GRADIENTS.roommate,
        },
        {
            id: 'flatmate',
            title: 'Find Flatmate',
            emoji: '👯',
            description: 'Need a place and a roommate',
            gradient: GRADIENTS.flatmate,
        },
        {
            id: 'flat',
            title: 'Find Flat',
            emoji: '🏠',
            description: 'Searching for the perfect place',
            gradient: GRADIENTS.flat,
        },
    ];

    const handleSelect = (modeId) => {
        setSelectedMode(modeId);
        Animated.sequence([
            Animated.timing(scaleAnim, { toValue: 1.05, duration: 150, useNativeDriver: true }),
            Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }),
        ]).start();
    };

    const handleContinue = () => {
        if (selectedMode) navigation.navigate('Home', { mode: selectedMode });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>HeyRoomie 🏡</Text>
                <Text style={styles.tagline}>Find your perfect living match</Text>
            </View>

            {/* Scrollable Mode Cards */}
            <ScrollView
                contentContainerStyle={styles.modesContainer}
                showsVerticalScrollIndicator={false}
            >
                {modes.map((mode) => {
                    const isSelected = selectedMode === mode.id;

                    return (
                        <Animated.View
                            key={mode.id}
                            style={[
                                styles.animatedCard,
                                isSelected && { transform: [{ scale: scaleAnim }] },
                            ]}
                        >
                            <TouchableOpacity
                                activeOpacity={0.85}
                                onPress={() => handleSelect(mode.id)}
                                style={styles.touchable}
                            >
                                <LinearGradient
                                    colors={isSelected ? mode.gradient : ['#ffffff', '#f9f9f9']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={[
                                        styles.modeCard,
                                        isSelected && styles.modeCardSelected,
                                        SHADOWS.medium,
                                    ]}
                                >
                                    <View style={styles.cardContent}>
                                        <Text style={styles.modeEmoji}>{mode.emoji}</Text>
                                        <Text
                                            style={[
                                                styles.modeTitle,
                                                isSelected && { color: COLORS.white },
                                            ]}
                                        >
                                            {mode.title}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.modeDescription,
                                                isSelected && { color: COLORS.white + 'cc' },
                                            ]}
                                        >
                                            {mode.description}
                                        </Text>
                                    </View>

                                    {isSelected && (
                                        <View style={styles.selectedIndicator}>
                                            <Text style={styles.checkmark}>✓</Text>
                                        </View>
                                    )}
                                </LinearGradient>
                            </TouchableOpacity>
                        </Animated.View>
                    );
                })}
            </ScrollView>

            {/* Continue Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.continueButton,
                        !selectedMode && styles.continueButtonDisabled,
                    ]}
                    onPress={handleContinue}
                    disabled={!selectedMode}
                    activeOpacity={0.8}
                >
                    <Text style={styles.continueButtonText}>Continue</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.loginLink} activeOpacity={0.7}>
                    <Text style={styles.loginText}>
                        Already have a profile?{' '}
                        <Text style={styles.loginTextBold}>Log In</Text>
                    </Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        alignItems: 'center',
        paddingTop: SIZES.xxxl, // extra space for the logo
        paddingBottom: SIZES.md,
    },
    logo: {
        fontSize: SIZES.h1,
        fontWeight: '800',
        color: COLORS.primary,
        marginBottom: SIZES.xs,
    },
    tagline: {
        fontSize: SIZES.body,
        color: COLORS.gray,
        fontWeight: '500',
    },
    modesContainer: {
        justifyContent: 'flex-start',
        paddingHorizontal: SIZES.lg,
        paddingBottom: SIZES.xxl,
    },
    animatedCard: {
        marginBottom: SIZES.lg,
    },
    touchable: {
        borderRadius: SIZES.radiusLg,
        overflow: 'hidden',
    },
    modeCard: {
        borderRadius: SIZES.radiusLg,
        paddingVertical: SIZES.xl,
        paddingHorizontal: SIZES.lg,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
    },
    modeCardSelected: {
        borderColor: COLORS.primary,
    },
    cardContent: {
        alignItems: 'center',
    },
    modeEmoji: {
        fontSize: 48,
        marginBottom: SIZES.md,
    },
    modeTitle: {
        fontSize: SIZES.h3,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.xs,
    },
    modeDescription: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        textAlign: 'center',
        width: width * 0.7,
    },
    selectedIndicator: {
        position: 'absolute',
        top: SIZES.md,
        right: SIZES.md,
        backgroundColor: COLORS.white + '33',
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    checkmark: {
        color: COLORS.white,
        fontSize: 18,
        fontWeight: 'bold',
    },
    footer: {
        paddingHorizontal: SIZES.lg,
        paddingBottom: SIZES.lg,
    },
    continueButton: {
        backgroundColor: COLORS.primary,
        borderRadius: SIZES.radiusFull,
        paddingVertical: SIZES.md + 2,
        alignItems: 'center',
        marginBottom: SIZES.md,
        ...SHADOWS.medium,
    },
    continueButtonDisabled: {
        backgroundColor: COLORS.lightGray,
    },
    continueButtonText: {
        color: COLORS.white,
        fontSize: SIZES.h4,
        fontWeight: 'bold',
    },
    loginLink: {
        alignItems: 'center',
        paddingVertical: SIZES.sm,
    },
    loginText: {
        color: COLORS.gray,
        fontSize: SIZES.body,
    },
    loginTextBold: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
});

export default ModeSelectionScreen;

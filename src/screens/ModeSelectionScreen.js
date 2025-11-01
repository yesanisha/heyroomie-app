import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    StatusBar,
    ScrollView,
    Animated,
    Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../constants/theme.js';

const ModeSelectionScreen = ({ navigation }) => {
    const [selectedMode, setSelectedMode] = useState(null);
    const animatedValues = useRef({
        roommate: new Animated.Value(0),
        flatmate: new Animated.Value(0),
        flat: new Animated.Value(0),
    }).current;

    const modes = [
        {
            id: 'roommate',
            title: 'Find Roommate',
            description: 'Looking for someone to share your flat',
            icon: require('../assets/icons/roommate.png'),
            gradient: GRADIENTS.flat,
        },
        {
            id: 'flatmate',
            title: 'Find Flatmate',
            description: 'Need a place and a roommate',
            icon: require('../assets/icons/flatmate.png'),
            gradient: GRADIENTS.flat,
        },
        {
            id: 'flat',
            title: 'Find Flat',
            description: 'Searching for the perfect place',
            icon: require('../assets/icons/flat.png'),
            gradient: GRADIENTS.flat,
        },
    ];

    const handleSelect = (modeId) => {
        setSelectedMode(modeId);

        // Animate the selected card
        Animated.spring(animatedValues[modeId], {
            toValue: 1,
            useNativeDriver: true,
            friction: 8,
            tension: 40,
        }).start();

        // Reset other cards
        Object.keys(animatedValues).forEach(key => {
            if (key !== modeId) {
                Animated.timing(animatedValues[key], {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: true,
                }).start();
            }
        });
    };

    const handleContinue = () => {
        if (selectedMode) navigation.navigate('Home', { mode: selectedMode });
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.logo}>HeyRoomie </Text>
                <Text style={styles.tagline}>Find your perfect living match</Text>
            </View>

            {/* Scrollable Mode Cards */}
            <ScrollView
                contentContainerStyle={styles.modesContainer}
                showsVerticalScrollIndicator={false}
            >
                {modes.map((mode) => {
                    const isSelected = selectedMode === mode.id;
                    const scale = animatedValues[mode.id].interpolate({
                        inputRange: [0, 1],
                        outputRange: [1, 1.02],
                    });

                    const opacity = animatedValues[mode.id].interpolate({
                        inputRange: [0, 1],
                        outputRange: [0.95, 1],
                    });

                    return (
                        <Animated.View
                            key={mode.id}
                            style={[
                                styles.animatedCard,
                                {
                                    transform: [{ scale }],
                                    opacity,
                                },
                            ]}
                        >
                            <TouchableOpacity
                                activeOpacity={0.9}
                                onPress={() => handleSelect(mode.id)}
                                style={styles.touchable}
                            >
                                <LinearGradient
                                    colors={isSelected ? mode.gradient : ['#FFFFFF', '#FAFAFA']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={[
                                        styles.modeCard,
                                        isSelected && styles.modeCardSelected,
                                    ]}
                                >
                                    {/* Icon Container */}
                                    <View style={[
                                        styles.iconContainer,
                                        isSelected && styles.iconContainerSelected
                                    ]}>
                                        <Image
                                            source={mode.icon}
                                            style={styles.modeIcon}
                                            resizeMode="contain"
                                        />
                                    </View>

                                    {/* Card Content */}
                                    <View style={styles.cardContent}>
                                        <Text
                                            style={[
                                                styles.modeTitle,
                                                isSelected && styles.modeTitleSelected,
                                            ]}
                                        >
                                            {mode.title}
                                        </Text>
                                        <Text
                                            style={[
                                                styles.modeDescription,
                                                isSelected && styles.modeDescriptionSelected,
                                            ]}
                                        >
                                            {mode.description}
                                        </Text>
                                    </View>

                                    {/* Selection Indicator */}
                                    {isSelected && (
                                        <View style={styles.selectedBadge}>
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
        paddingTop: SIZES.xxl,
        paddingBottom: SIZES.xl,
        paddingHorizontal: SIZES.lg,
    },
    logo: {
        fontSize: 36,
        fontWeight: '800',
        color: COLORS.primary,
        marginBottom: SIZES.xs,
        letterSpacing: -0.5,
    },
    tagline: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        fontWeight: '400',
        letterSpacing: 0.3,
    },
    modesContainer: {
        flexGrow: 1,
        justifyContent: 'center',
        paddingHorizontal: SIZES.lg,
        paddingVertical: SIZES.md,
    },
    animatedCard: {
        marginBottom: SIZES.md + SIZES.xs,
    },
    touchable: {
        borderRadius: SIZES.radiusXl,
        overflow: 'hidden',
    },
    modeCard: {
        borderRadius: SIZES.radiusXl,
        paddingVertical: SIZES.lg + SIZES.xs, // reduced from xl + sm
        paddingHorizontal: SIZES.lg + SIZES.xs, // slightly smaller
        borderWidth: 1.5,
        borderColor: 'rgba(107, 66, 38, 0.12)',
        flexDirection: 'row',
        alignItems: 'center',
        minHeight: 85, // reduced from 100
        ...SHADOWS.small,
    },

    modeCardSelected: {
        borderWidth: 0,
        ...SHADOWS.large,
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(107, 66, 38, 0.08)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.md + SIZES.xs,
    },
    iconContainerSelected: {
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
    },
    modeIcon: {
        width: 40,
        height: 40,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'center',
    },
    modeTitle: {
        fontSize: SIZES.h4,
        fontWeight: '700',
        color: COLORS.primaryDark,
        marginBottom: SIZES.xs - 2,
        letterSpacing: -0.3,
    },
    modeTitleSelected: {
        color: COLORS.white,
    },
    modeDescription: {
        fontSize: SIZES.bodySmall - 1,
        color: COLORS.gray,
        lineHeight: 18,
        fontWeight: '400',
        letterSpacing: 0.1,
    },
    modeDescriptionSelected: {
        color: 'rgba(255, 255, 255, 0.85)',
    },
    selectedBadge: {
        position: 'absolute',
        top: SIZES.md,
        right: SIZES.md,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1.5,
        borderColor: 'rgba(255, 255, 255, 0.9)',
    },
    checkmark: {
        color: COLORS.white,
        fontSize: 16,
        fontWeight: '900',
    },
    footer: {
        paddingHorizontal: SIZES.lg,
        paddingBottom: SIZES.lg,
        paddingTop: SIZES.sm,
    },
    continueButton: {
        backgroundColor: COLORS.primary,
        borderRadius: SIZES.radiusFull,
        paddingVertical: SIZES.md + SIZES.xs,
        alignItems: 'center',
        marginBottom: SIZES.md,
        ...SHADOWS.medium,
    },
    continueButtonDisabled: {
        backgroundColor: COLORS.lightGray,
        opacity: 0.6,
    },
    continueButtonText: {
        color: COLORS.white,
        fontSize: SIZES.h4 - 1,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    loginLink: {
        alignItems: 'center',
        paddingVertical: SIZES.sm,
    },
    loginText: {
        color: COLORS.gray,
        fontSize: SIZES.bodySmall,
        fontWeight: '400',
    },
    loginTextBold: {
        color: COLORS.primary,
        fontWeight: '700',
    },
});

export default ModeSelectionScreen;

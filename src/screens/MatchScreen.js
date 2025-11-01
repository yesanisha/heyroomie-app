import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../constants/theme';

const MatchScreen = ({ route, navigation }) => {
    const { matchedUser } = route.params;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 40,
                friction: 8,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const handleSendMessage = () => {
        navigation.navigate('Chat', { user: matchedUser });
    };

    const handleKeepBrowsing = () => {
        navigation.goBack();
    };

    return (
        <LinearGradient
            colors={GRADIENTS.flat}
            style={styles.container}
        >
            <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
                <Animated.View
                    style={[
                        styles.content,
                        {
                            opacity: fadeAnim,
                            transform: [
                                { scale: scaleAnim },
                                { translateY: slideAnim }
                            ],
                        },
                    ]}
                >
                    {/* Success Icon */}
                    <View style={styles.iconContainer}>
                        <View style={styles.checkmarkCircle}>
                            <Text style={styles.checkmark}>✓</Text>
                        </View>
                    </View>

                    {/* Title */}
                    <Text style={styles.title}>Connection Made!</Text>
                    <Text style={styles.subtitle}>
                        You and {matchedUser.name} are interested in connecting
                    </Text>

                    {/* Profile Card */}
                    <View style={styles.profileCard}>
                        <Image
                            source={{ uri: matchedUser.image }}
                            style={styles.profileImage}
                        />
                        <View style={styles.profileInfo}>
                            <Text style={styles.profileName}>
                                {matchedUser.name}
                                {matchedUser.age && `, ${matchedUser.age}`}
                            </Text>
                            {matchedUser.subtitle && (
                                <Text style={styles.profileSubtitle}>{matchedUser.subtitle}</Text>
                            )}
                            {matchedUser.distance && (
                                <Text style={styles.profileDistance}>{matchedUser.distance}</Text>
                            )}
                        </View>
                    </View>

                    {/* Info Text */}
                    <Text style={styles.infoText}>
                        Start a conversation to learn more about each other and discuss living arrangements
                    </Text>

                    {/* Action Buttons */}
                    <View style={styles.buttonsContainer}>
                        <TouchableOpacity
                            style={styles.messageButton}
                            onPress={handleSendMessage}
                        >
                            <Text style={styles.messageButtonText}>Send Message</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.browseButton}
                            onPress={handleKeepBrowsing}
                        >
                            <Text style={styles.browseButtonText}>Keep Browsing</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </SafeAreaView>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
        paddingHorizontal: SIZES.xl,
        width: '100%',
    },
    iconContainer: {
        marginBottom: SIZES.xl,
    },
    checkmarkCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.5)',
    },
    checkmark: {
        fontSize: 50,
        color: COLORS.white,
        fontWeight: 'bold',
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: SIZES.xs,
        textAlign: 'center',
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: SIZES.body,
        color: 'rgba(255, 255, 255, 0.9)',
        textAlign: 'center',
        marginBottom: SIZES.xxl,
        lineHeight: 22,
        paddingHorizontal: SIZES.md,
    },
    profileCard: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radiusXl,
        padding: SIZES.lg,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SIZES.lg,
        ...SHADOWS.large,
    },
    profileImage: {
        width: 80,
        height: 80,
        borderRadius: 40,
        marginRight: SIZES.md,
        backgroundColor: COLORS.lightGray,
    },
    profileInfo: {
        flex: 1,
    },
    profileName: {
        fontSize: SIZES.h4,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.xs - 2,
        letterSpacing: -0.3,
    },
    profileSubtitle: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        marginBottom: 4,
        lineHeight: 18,
    },
    profileDistance: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        fontWeight: '500',
    },
    infoText: {
        fontSize: SIZES.bodySmall,
        color: 'rgba(255, 255, 255, 0.85)',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: SIZES.xl,
        paddingHorizontal: SIZES.md,
    },
    buttonsContainer: {
        width: '100%',
    },
    messageButton: {
        width: '100%',
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radiusFull,
        paddingVertical: SIZES.md + SIZES.xs,
        alignItems: 'center',
        marginBottom: SIZES.md,
        ...SHADOWS.medium,
    },
    messageButtonText: {
        color: COLORS.primary,
        fontSize: SIZES.h4,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    browseButton: {
        paddingVertical: SIZES.md + SIZES.xs,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: SIZES.radiusFull,
    },
    browseButtonText: {
        color: COLORS.white,
        fontSize: SIZES.body,
        fontWeight: '600',
        letterSpacing: 0.3,
    },
});

export default MatchScreen;
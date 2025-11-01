import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    Animated,
    Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, SIZES } from '../utils/theme';

const { width, height } = Dimensions.get('window');

const MatchScreen = ({ route, navigation }) => {
    const { matchedUser } = route.params;
    const scaleAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.timing(fadeAnim, {
                toValue: 1,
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
            colors={['#FF6B9D', '#FF8FB3', '#FFB5D0']}
            style={styles.container}
        >
            {/* Confetti/Stars Effect */}
            <View style={styles.confetti}>
                {[...Array(20)].map((_, i) => (
                    <Text key={i} style={[styles.star, {
                        left: Math.random() * width,
                        top: Math.random() * height * 0.3,
                        fontSize: 20 + Math.random() * 20,
                    }]}>
                        ✨
                    </Text>
                ))}
            </View>

            <Animated.View
                style={[
                    styles.content,
                    {
                        opacity: fadeAnim,
                        transform: [{ scale: scaleAnim }],
                    },
                ]}
            >
                {/* Match Icon */}
                <Text style={styles.matchEmoji}>💫</Text>
                <Text style={styles.matchTitle}>It's a Match!</Text>
                <Text style={styles.matchSubtitle}>
                    You and {matchedUser.name} both want to connect
                </Text>

                {/* Profile Images */}
                <View style={styles.imagesContainer}>
                    <View style={styles.imageWrapper}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400' }}
                            style={styles.profileImage}
                        />
                    </View>
                    <View style={styles.heartContainer}>
                        <LinearGradient
                            colors={[COLORS.accent, COLORS.accentLight]}
                            style={styles.heart}
                        >
                            <Text style={styles.heartIcon}>💛</Text>
                        </LinearGradient>
                    </View>
                    <View style={styles.imageWrapper}>
                        <Image
                            source={{ uri: matchedUser.image }}
                            style={styles.profileImage}
                        />
                    </View>
                </View>

                {/* Action Buttons */}
                <View style={styles.buttonsContainer}>
                    <TouchableOpacity
                        style={styles.messageButton}
                        onPress={handleSendMessage}
                    >
                        <LinearGradient
                            colors={[COLORS.white, COLORS.beige]}
                            style={styles.messageButtonGradient}
                        >
                            <Text style={styles.messageButtonText}>Send a Message</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.browseButton}
                        onPress={handleKeepBrowsing}
                    >
                        <Text style={styles.browseButtonText}>Keep Browsing</Text>
                    </TouchableOpacity>
                </View>
            </Animated.View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    confetti: {
        position: 'absolute',
        width: '100%',
        height: '100%',
    },
    star: {
        position: 'absolute',
    },
    content: {
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    matchEmoji: {
        fontSize: 80,
        marginBottom: 16,
    },
    matchTitle: {
        fontSize: SIZES.h1,
        fontWeight: 'bold',
        color: COLORS.white,
        marginBottom: 8,
    },
    matchSubtitle: {
        fontSize: SIZES.body,
        color: COLORS.white,
        textAlign: 'center',
        marginBottom: 40,
    },
    imagesContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 50,
    },
    imageWrapper: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: COLORS.white,
        overflow: 'hidden',
    },
    profileImage: {
        width: '100%',
        height: '100%',
    },
    heartContainer: {
        marginHorizontal: -20,
        zIndex: 10,
    },
    heart: {
        width: 60,
        height: 60,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: COLORS.white,
    },
    heartIcon: {
        fontSize: 32,
    },
    buttonsContainer: {
        width: '100%',
    },
    messageButton: {
        width: '100%',
        borderRadius: 30,
        overflow: 'hidden',
        marginBottom: 16,
    },
    messageButtonGradient: {
        paddingVertical: 16,
        alignItems: 'center',
    },
    messageButtonText: {
        color: COLORS.accent,
        fontSize: SIZES.h4,
        fontWeight: 'bold',
    },
    browseButton: {
        paddingVertical: 16,
        alignItems: 'center',
    },
    browseButtonText: {
        color: COLORS.white,
        fontSize: SIZES.body,
        fontWeight: '600',
    },
});

export default MatchScreen;
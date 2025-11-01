import React, { useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    ScrollView,
    TouchableOpacity,
    Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { COLORS, SIZES, FONTS } from '../utils/theme.js';

const { width, height } = Dimensions.get('window');

const slides = [
    {
        id: 1,
        emoji: '🏡',
        title: 'Find Your Perfect Roommate',
        description: 'Swipe through profiles to find compatible roommates who match your lifestyle',
        gradient: ['#4ECDC4', '#44A8A0'],
    },
    {
        id: 2,
        emoji: '🏠',
        title: 'List Your Flat or Room Easily',
        description: 'Create a profile for your place and connect with potential flatmates',
        gradient: ['#FFE66D', '#FFC93C'],
    },
    {
        id: 3,
        emoji: '✨',
        title: 'Swipe. Match. Move In!',
        description: 'Chat with matches, schedule visits, and find your new home',
        gradient: ['#FF6B9D', '#FF8FB3'],
    },
];

const OnboardingScreen = ({ navigation }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useRef(new Animated.Value(0)).current;
    const scrollViewRef = useRef(null);

    const handleScroll = Animated.event(
        [{ nativeEvent: { contentOffset: { x: scrollX } } }],
        {
            useNativeDriver: false,
            listener: (event) => {
                const index = Math.round(event.nativeEvent.contentOffset.x / width);
                setCurrentIndex(index);
            },
        }
    );

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            scrollViewRef.current?.scrollTo({
                x: width * (currentIndex + 1),
                animated: true,
            });
        } else {
            navigation.replace('ModeSelection');
        }
    };

    const handleSkip = () => {
        navigation.replace('ModeSelection');
    };

    return (
        <View style={styles.container}>
            <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
                <Text style={styles.skipText}>Skip</Text>
            </TouchableOpacity>

            <ScrollView
                ref={scrollViewRef}
                horizontal
                pagingEnabled
                showsHorizontalScrollIndicator={false}
                onScroll={handleScroll}
                scrollEventThrottle={16}
            >
                {slides.map((slide) => (
                    <View key={slide.id} style={styles.slide}>
                        <LinearGradient
                            colors={slide.gradient}
                            style={styles.emojiContainer}
                        >
                            <Text style={styles.emoji}>{slide.emoji}</Text>
                        </LinearGradient>
                        <Text style={styles.title}>{slide.title}</Text>
                        <Text style={styles.description}>{slide.description}</Text>
                    </View>
                ))}
            </ScrollView>

            <View style={styles.footer}>
                <View style={styles.pagination}>
                    {slides.map((_, index) => {
                        const inputRange = [
                            (index - 1) * width,
                            index * width,
                            (index + 1) * width,
                        ];

                        const dotWidth = scrollX.interpolate({
                            inputRange,
                            outputRange: [8, 24, 8],
                            extrapolate: 'clamp',
                        });

                        const opacity = scrollX.interpolate({
                            inputRange,
                            outputRange: [0.3, 1, 0.3],
                            extrapolate: 'clamp',
                        });

                        return (
                            <Animated.View
                                key={index}
                                style={[
                                    styles.dot,
                                    {
                                        width: dotWidth,
                                        opacity,
                                    },
                                ]}
                            />
                        );
                    })}
                </View>

                <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
                    <LinearGradient
                        colors={[COLORS.primary, COLORS.primaryDark]}
                        style={styles.nextButtonGradient}
                    >
                        <Text style={styles.nextButtonText}>
                            {currentIndex === slides.length - 1 ? "Get Started" : "Next"}
                        </Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
    },
    skipButton: {
        position: 'absolute',
        top: 50,
        right: 20,
        zIndex: 10,
        padding: 10,
    },
    skipText: {
        color: COLORS.gray,
        fontSize: SIZES.body,
        fontWeight: '600',
    },
    slide: {
        width: width,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
    },
    emojiContainer: {
        width: 180,
        height: 180,
        borderRadius: 90,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 40,
    },
    emoji: {
        fontSize: 80,
    },
    title: {
        fontSize: SIZES.h1,
        fontWeight: 'bold',
        color: COLORS.black,
        textAlign: 'center',
        marginBottom: 16,
    },
    description: {
        fontSize: SIZES.body,
        color: COLORS.darkGray,
        textAlign: 'center',
        lineHeight: 24,
    },
    footer: {
        paddingHorizontal: 20,
        paddingBottom: 40,
        alignItems: 'center',
    },
    pagination: {
        flexDirection: 'row',
        marginBottom: 24,
    },
    dot: {
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.primary,
        marginHorizontal: 4,
    },
    nextButton: {
        width: '100%',
        borderRadius: 30,
        overflow: 'hidden',
    },
    nextButtonGradient: {
        height: SIZES.buttonHeight,
        alignItems: 'center',
        justifyContent: 'center',
    },
    nextButtonText: {
        color: COLORS.white,
        fontSize: SIZES.h4,
        fontWeight: 'bold',
    },
});

export default OnboardingScreen;
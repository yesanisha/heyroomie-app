import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Modal,
    StatusBar,
    Animated,
    Dimensions,
    PanResponder,
    Platform,
    Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import SwipeCard from '../components/SwipeCard';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../constants/theme';

const { width, height } = Dimensions.get('window');
const SWIPE_THRESHOLD = width * 0.25;

// Sample data with full details
const sampleProfiles = {
    roommate: [
        {
            id: 1,
            name: 'Anisha',
            age: 21,
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
            images: [
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800',
                'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800',
                'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=800',
                'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800',
                'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800',
            ],
            verified: true,
            subtitle: 'Looking for female roommate | Budget ₹12k',
            tags: ['Pet Friendly', 'Non-Smoker', 'Vegetarian', 'Night Owl'],
            about: "Creative soul who loves cooking and yoga. Looking for a chill roommate to share good vibes!",
            occupation: 'Graphic Designer at Adobe',
            lifestyle: {
                smoking: 'Non-Smoker',
                pets: 'Pet Friendly',
                sleep: 'Night Owl',
                diet: 'Vegetarian',
            },
            preferences: {
                location: 'Koramangala, Bangalore',
                budget: '₹10,000 - ₹12,000',
                moveInDate: 'December 2024',
            },
            distance: '2.5 km away',
        },
        {
            id: 2,
            name: 'Priya',
            age: 24,
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
            images: [
                'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800',
                'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800',
                'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=800',
                'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800',
            ],
            verified: true,
            subtitle: 'Software Engineer | Budget ₹15k',
            tags: ['Fitness Freak', 'Early Bird', 'No Pets', 'Non-Smoker'],
            about: 'Working professional looking for clean and organized roommate.',
            occupation: 'Software Engineer at Google',
            lifestyle: {
                smoking: 'Non-Smoker',
                pets: 'No Pets',
                sleep: 'Early Bird',
                cleanliness: 'Very Clean',
            },
            preferences: {
                location: 'Indiranagar, Bangalore',
                budget: '₹12,000 - ₹15,000',
                moveInDate: 'January 2025',
            },
            distance: '3.8 km away',
        },
        {
            id: 3,
            name: 'Rahul',
            age: 26,
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
            images: [
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800',
                'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
            ],
            verified: false,
            subtitle: 'Startup Founder | Budget ₹20k',
            tags: ['Tech Enthusiast', 'Night Owl', 'Pet Lover', 'Foodie'],
            about: 'Building a startup, looking for like-minded roommate!',
            distance: '1.2 km away',
        },
    ],
    flatmate: [
        {
            id: 4,
            name: 'Aditya',
            age: 28,
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
            images: [
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
                'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800',
                'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800',
            ],
            verified: true,
            subtitle: 'Have 3BHK | Need 2 flatmates | ₹10k/person',
            tags: ['Furnished', 'Wifi', 'AC', 'Gym'],
            about: 'Have spacious flat in Koramangala. Looking for working professionals.',
            occupation: 'Product Manager at Amazon',
            preferences: {
                location: 'Koramangala, Bangalore',
                budget: '₹10,000 per person',
                moveInDate: 'Immediately',
            },
            distance: '4.5 km away',
        },
    ],
    flat: [
        {
            id: 5,
            name: '2BHK in Koramangala',
            title: '2BHK in Koramangala',
            image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
            images: [
                'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
                'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
                'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800',
                'https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?w=800',
            ],
            rent: '25000',
            location: 'Koramangala, Bangalore',
            bedrooms: '2',
            area: '1200',
            amenities: ['Wifi', 'Balcony', 'Near Metro', 'Pet Friendly', 'Parking', 'Gym', 'Swimming Pool'],
            description: 'Beautiful apartment in prime location with modern amenities. Perfect for professionals or small families.',
            postedBy: {
                name: 'Rajesh Kumar',
                role: 'Property Owner',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
            },
            distance: '2 km away',
        },
        {
            id: 6,
            name: '1BHK in Indiranagar',
            title: '1BHK in Indiranagar',
            image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
            images: [
                'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
                'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
                'https://images.unsplash.com/photo-1571508601936-66b9b4c09b93?w=800',
                'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=800',
            ],
            rent: '18000',
            location: 'Indiranagar, Bangalore',
            bedrooms: '1',
            area: '650',
            amenities: ['Furnished', 'AC', 'Parking', 'Security', 'Wifi', 'Modular Kitchen'],
            description: 'Cozy flat perfect for single occupancy or couple.',
            distance: '3.5 km away',
        },
    ],
};

const HomeScreen = ({ route, navigation }) => {
    const [currentMode, setCurrentMode] = useState(route.params?.mode || 'roommate');
    const [profiles, setProfiles] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showModeModal, setShowModeModal] = useState(false);

    const position = useRef(new Animated.ValueXY()).current;
    const rotate = position.x.interpolate({
        inputRange: [-width / 2, 0, width / 2],
        outputRange: ['-10deg', '0deg', '10deg'],
        extrapolate: 'clamp',
    });

    const likeOpacity = position.x.interpolate({
        inputRange: [0, SWIPE_THRESHOLD],
        outputRange: [0, 1],
        extrapolate: 'clamp',
    });

    const nopeOpacity = position.x.interpolate({
        inputRange: [-SWIPE_THRESHOLD, 0],
        outputRange: [1, 0],
        extrapolate: 'clamp',
    });

    const panResponder = PanResponder.create({
        onMoveShouldSetPanResponder: (_, gesture) => {
            // Only capture horizontal swipes, allow vertical scrolling
            const isHorizontalSwipe = Math.abs(gesture.dx) > Math.abs(gesture.dy) && Math.abs(gesture.dx) > 10;
            return isHorizontalSwipe;
        },
        onPanResponderMove: (_, gesture) => {
            // Only track horizontal movement for card swiping
            if (Math.abs(gesture.dx) > Math.abs(gesture.dy)) {
                position.setValue({ x: gesture.dx, y: 0 });
            }
        },
        onPanResponderRelease: (_, gesture) => {
            if (gesture.dx > SWIPE_THRESHOLD) {
                handleSwipeRight();
            } else if (gesture.dx < -SWIPE_THRESHOLD) {
                handleSwipeLeft();
            } else {
                resetPosition();
            }
        },
    });

    useEffect(() => {
        loadProfiles();
    }, [currentMode]);

    const loadProfiles = () => {
        setProfiles(sampleProfiles[currentMode] || []);
        setCurrentIndex(0);
        resetPosition();
    };

    const resetPosition = () => {
        Animated.spring(position, {
            toValue: { x: 0, y: 0 },
            useNativeDriver: true,
        }).start();
    };

    const handleSwipeLeft = () => {
        Animated.timing(position, {
            toValue: { x: -width * 1.5, y: 0 },
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            setCurrentIndex((prev) => prev + 1);
            position.setValue({ x: 0, y: 0 });
        });
    };

    const handleSwipeRight = () => {
        const item = profiles[currentIndex];
        Animated.timing(position, {
            toValue: { x: width * 1.5, y: 0 },
            duration: 300,
            useNativeDriver: true,
        }).start(() => {
            setCurrentIndex((prev) => prev + 1);
            position.setValue({ x: 0, y: 0 });
            setTimeout(() => {
                navigation.navigate('Match', { matchedUser: item });
            }, 200);
        });
    };

    const getModeLabel = () => {
        return { roommate: 'Roommate', flatmate: 'Flatmate', flat: 'Find Flat' }[currentMode];
    };

    const getModeIcon = () => {
        return { roommate: 'RM', flatmate: 'FM', flat: 'FL' }[currentMode];
    };

    const currentProfile = profiles[currentIndex];
    const noMoreCards = currentIndex >= profiles.length;

    return (
        <SafeAreaView
            style={{ flex: 1, backgroundColor: COLORS.background }}
            edges={['top', 'bottom']} // top: status bar/notch, bottom: navigation/home bar
        >
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Top Navigation */}
            <View style={styles.topNav}>
                {/* Profile Button */}
                <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Profile')}>
                    <View style={styles.navIconContainer}>
                        <Image
                            source={require('../assets/icons/profile.png')}
                            style={styles.navIcon}
                            resizeMode="contain"
                        />
                    </View>
                </TouchableOpacity>

                {/* Mode Selector (center) */}
                <TouchableOpacity style={styles.modeSelector} onPress={() => setShowModeModal(true)}>
                    <View style={styles.modeContent}>
                        <View style={styles.modeIconBadge}>
                            <Text style={styles.modeIconText}>{getModeIcon()}</Text>
                        </View>
                        <Text style={styles.modeLabel}>{getModeLabel()}</Text>
                        <Text style={styles.dropdownIcon}>▼</Text>
                    </View>
                </TouchableOpacity>

                {/* Filter Button */}
                <TouchableOpacity style={styles.navButton} onPress={() => navigation.navigate('Filters')}>
                    <View style={styles.navIconContainer}>
                        <Image
                            source={require('../assets/icons/filter.png')}
                            style={styles.navIcon}
                            resizeMode="contain"
                        />
                    </View>
                </TouchableOpacity>
            </View>




            {/* Card Area */}
            < View style={styles.cardContainer} >
                {noMoreCards || !currentProfile ? (
                    <View style={styles.noCardsContent}>
                        <View style={styles.noCardsIconWrapper}>
                            <Text style={styles.noCardsIcon}>All Done</Text>
                        </View>
                        <Text style={styles.noCardsTitle}>You're all caught up!</Text>
                        <Text style={styles.noCardsSubtext}>Check back later for new profiles</Text>
                        <TouchableOpacity style={styles.reloadButton} onPress={loadProfiles}>
                            <LinearGradient colors={GRADIENTS.primary} style={styles.reloadButtonGradient}>
                                <Text style={styles.reloadButtonText}>Reload</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <Animated.View
                        style={[
                            styles.cardWrapper,
                            {
                                transform: [
                                    { translateX: position.x },
                                    { translateY: position.y },
                                    { rotate },
                                ],
                            },
                        ]}
                        {...panResponder.panHandlers}
                    >
                        {/* LIKE Stamp */}
                        <Animated.View style={[styles.stampLike, { opacity: likeOpacity }]}>
                            <Text style={styles.stampText}>♡</Text>
                        </Animated.View>

                        {/* NOPE Stamp */}
                        <Animated.View style={[styles.stampNope, { opacity: nopeOpacity }]}>
                            <Text style={styles.stampText}>⤬</Text>
                        </Animated.View>

                        <SwipeCard data={currentProfile} mode={currentMode} />
                    </Animated.View>
                )}
            </View >

            {/* Action Buttons */}
            < View style={styles.actionsContainer} >
                {/* <TouchableOpacity
                    style={[styles.actionButton, styles.skipButton]}
                    onPress={handleSwipeLeft}
                    disabled={noMoreCards}
                >
                    <Text style={styles.skipIcon}>✕</Text>
                </TouchableOpacity> */}
                {/* 
                <TouchableOpacity
                    style={[styles.actionButton, styles.superLikeButton]}
                    disabled={noMoreCards}
                >
                    <LinearGradient colors={GRADIENTS.accent} style={styles.superLikeGradient}>
                        <Text style={styles.superLikeIcon}>★</Text>
                    </LinearGradient>
                </TouchableOpacity> */}

                {/* <TouchableOpacity
                    style={[styles.actionButton, styles.likeButton]}
                    onPress={handleSwipeRight}
                    disabled={noMoreCards}
                >
                    <LinearGradient colors={GRADIENTS.primary} style={styles.likeButtonGradient}>
                        <Text style={styles.likeIcon}>♥</Text>
                    </LinearGradient>
                </TouchableOpacity> */}
            </View >

            {/* Mode Selection Modal */}
            < Modal visible={showModeModal} transparent animationType="slide" onRequestClose={() => setShowModeModal(false)}>
                <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setShowModeModal(false)}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHandle} />
                        <Text style={styles.modalTitle}>Switch Mode</Text>
                        {[
                            { id: 'roommate', label: 'Find Roommate', gradient: GRADIENTS.flat },
                            { id: 'flatmate', label: 'Find Flatmate', gradient: GRADIENTS.flat },
                            { id: 'flat', label: 'Find Flat', gradient: GRADIENTS.flat },
                        ].map((mode) => (
                            <TouchableOpacity
                                key={mode.id}
                                style={[styles.modalOption, currentMode === mode.id && styles.modalOptionActive]}
                                onPress={() => { setCurrentMode(mode.id); setShowModeModal(false); }}
                            >
                                <LinearGradient
                                    colors={currentMode === mode.id ? mode.gradient : ['transparent', 'transparent']}
                                    style={styles.modalOptionGradient}
                                >
                                    <Text style={[styles.modalOptionText, currentMode === mode.id && styles.modalOptionTextActive]}>
                                        {mode.label}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        ))}
                    </View>
                </TouchableOpacity>
            </Modal >
        </SafeAreaView >
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    topNav: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.md
    },
    navButton: {
        width: 50,
        height: 50
    },
    navIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.white,
        alignItems: 'center',
        justifyContent: 'center',
        ...SHADOWS.small
    },
    navIcon: {
        width: 24,
        height: 24,
        tintColor: COLORS.primaryDark
    },
    modeSelector: {
        flex: 1,
        marginHorizontal: SIZES.md
    },
    modeContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.white,
        paddingHorizontal: SIZES.lg,
        paddingVertical: 14,
        borderRadius: SIZES.radiusFull,
        ...SHADOWS.small
    },
    modeIconBadge: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: SIZES.xs
    },
    modeIconText: {
        fontSize: 10,
        fontWeight: '700',
        color: COLORS.white
    },
    modeLabel: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.black, marginRight: SIZES.xs },
    dropdownIcon: { fontSize: 10, color: COLORS.gray },
    cardContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'flex-start',
        paddingTop: SIZES.sm,
    },
    cardWrapper: { position: 'relative' },
    stampLike: { position: 'absolute', top: 50, right: 30, zIndex: 10, borderWidth: 4, borderColor: COLORS.like, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8, transform: [{ rotate: '20deg' }] },
    stampNope: { position: 'absolute', top: 50, left: 30, zIndex: 10, borderWidth: 4, borderColor: COLORS.dislike, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8, transform: [{ rotate: '-20deg' }] },
    stampText: { fontSize: 32, fontWeight: 'bold', color: COLORS.white },
    noCardsContent: { alignItems: 'center', paddingHorizontal: SIZES.xl },
    noCardsIconWrapper: { width: 100, height: 100, borderRadius: 50, backgroundColor: COLORS.beige, alignItems: 'center', justifyContent: 'center', marginBottom: SIZES.lg },
    noCardsIcon: { fontSize: SIZES.body, fontWeight: '700', color: COLORS.primary },
    noCardsTitle: { fontSize: SIZES.h2, fontWeight: 'bold', color: COLORS.black, marginBottom: SIZES.xs },
    noCardsSubtext: { fontSize: SIZES.body, color: COLORS.gray, marginBottom: SIZES.xl, textAlign: 'center' },
    reloadButton: { borderRadius: SIZES.radiusFull, overflow: 'hidden' },
    reloadButtonGradient: { paddingHorizontal: SIZES.xl, paddingVertical: SIZES.md },
    reloadButtonText: { color: COLORS.white, fontSize: SIZES.body, fontWeight: '700' },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.lg,
        paddingVertical: SIZES.lg,
    },
    centerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: SIZES.md,
        flex: 1, // keeps center group centered
    },
    actionButton: { width: 60, height: 60, borderRadius: 30, alignItems: 'center', justifyContent: 'center', ...SHADOWS.medium },
    skipButton: { backgroundColor: COLORS.white },
    skipIcon: { fontSize: 28, color: COLORS.dislike, fontWeight: '300' },
    superLikeButton: { width: 50, height: 50, borderRadius: 25, overflow: 'hidden' },
    superLikeGradient: { width: 50, height: 50, alignItems: 'center', justifyContent: 'center' },
    superLikeIcon: { fontSize: 24 },
    likeButton: { overflow: 'hidden' },
    likeButtonGradient: { width: 60, height: 60, alignItems: 'center', justifyContent: 'center' },
    likeIcon: { fontSize: 28 },
    modalOverlay: { flex: 1, backgroundColor: COLORS.overlay, justifyContent: 'flex-end' },
    modalContent: { backgroundColor: COLORS.white, borderTopLeftRadius: SIZES.radiusXl, borderTopRightRadius: SIZES.radiusXl, padding: SIZES.lg, paddingBottom: SIZES.xxl },
    modalHandle: { width: 40, height: 5, backgroundColor: COLORS.lightGray, borderRadius: SIZES.radiusFull, alignSelf: 'center', marginBottom: SIZES.md },
    modalTitle: { fontSize: SIZES.h3, fontWeight: 'bold', color: COLORS.black, marginBottom: SIZES.lg, textAlign: 'center' },
    modalOption: { marginBottom: SIZES.sm, borderRadius: SIZES.radiusLg, overflow: 'hidden' },
    modalOptionActive: { ...SHADOWS.medium },
    modalOptionGradient: { flexDirection: 'row', alignItems: 'center', paddingVertical: 18, paddingHorizontal: SIZES.lg, backgroundColor: COLORS.beige },
    modalOptionIcon: { fontSize: 28, marginRight: SIZES.sm },
    modalOptionText: { fontSize: SIZES.body, fontWeight: '600', color: COLORS.darkGray },
    modalOptionTextActive: { color: COLORS.white },
});

export default HomeScreen;
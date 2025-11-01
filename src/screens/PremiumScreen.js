import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../constants/theme';

const PremiumScreen = ({ navigation }) => {
    const [selectedPlan, setSelectedPlan] = useState('monthly');

    const plans = [
        {
            id: 'monthly',
            duration: 'Monthly',
            price: '₹499',
            perMonth: '₹499/month',
            savings: null,
        },
        {
            id: 'quarterly',
            duration: '3 Months',
            price: '₹1,299',
            perMonth: '₹433/month',
            savings: 'Save 13%',
            popular: true,
        },
        {
            id: 'yearly',
            duration: '12 Months',
            price: '₹3,999',
            perMonth: '₹333/month',
            savings: 'Save 33%',
        },
    ];

    const features = [
        {
            icon: '∞',
            title: 'Unlimited Swipes',
            description: 'Browse as many profiles as you want',
        },
        {
            icon: '★',
            title: 'Unlimited Super Likes',
            description: 'Stand out from the crowd',
        },
        {
            icon: '↻',
            title: 'Unlimited Rewinds',
            description: 'Go back on accidental swipes',
        },
        {
            icon: '✓',
            title: 'See Who Liked You',
            description: 'View all your matches instantly',
        },
        {
            icon: '⚡',
            title: 'Priority Support',
            description: 'Get faster responses from our team',
        },
        {
            icon: '👁',
            title: 'Incognito Mode',
            description: 'Browse profiles privately',
        },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header with Gradient */}
                <LinearGradient colors={GRADIENTS.flat} style={styles.header}>
                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => navigation.goBack()}
                    >
                        <Text style={styles.closeIcon}>✕</Text>
                    </TouchableOpacity>

                    <View style={styles.headerContent}>
                        <View style={styles.premiumBadge}>
                            <Text style={styles.premiumIcon}>★</Text>
                        </View>
                        <Text style={styles.headerTitle}>HeyRoomie Premium</Text>
                        <Text style={styles.headerSubtitle}>
                            Unlock all features and find your perfect roommate faster
                        </Text>
                    </View>
                </LinearGradient>

                {/* Features */}
                <View style={styles.featuresSection}>
                    <Text style={styles.sectionTitle}>Premium Features</Text>
                    <View style={styles.featuresGrid}>
                        {features.map((feature, index) => (
                            <View key={index} style={styles.featureCard}>
                                <View style={styles.featureIconContainer}>
                                    <Text style={styles.featureIcon}>{feature.icon}</Text>
                                </View>
                                <Text style={styles.featureTitle}>{feature.title}</Text>
                                <Text style={styles.featureDescription}>
                                    {feature.description}
                                </Text>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Plans */}
                <View style={styles.plansSection}>
                    <Text style={styles.sectionTitle}>Choose Your Plan</Text>
                    {plans.map((plan) => (
                        <TouchableOpacity
                            key={plan.id}
                            style={[
                                styles.planCard,
                                selectedPlan === plan.id && styles.planCardSelected,
                            ]}
                            onPress={() => setSelectedPlan(plan.id)}
                            activeOpacity={0.8}
                        >
                            {plan.popular && (
                                <View style={styles.popularBadge}>
                                    <Text style={styles.popularText}>MOST POPULAR</Text>
                                </View>
                            )}
                            <View style={styles.planContent}>
                                <View style={styles.planInfo}>
                                    <Text style={styles.planDuration}>{plan.duration}</Text>
                                    <Text style={styles.planPerMonth}>{plan.perMonth}</Text>
                                    {plan.savings && (
                                        <View style={styles.savingsBadge}>
                                            <Text style={styles.savingsText}>{plan.savings}</Text>
                                        </View>
                                    )}
                                </View>
                                <View style={styles.planPriceContainer}>
                                    <Text style={styles.planPrice}>{plan.price}</Text>
                                    <View
                                        style={[
                                            styles.radioOuter,
                                            selectedPlan === plan.id && styles.radioOuterSelected,
                                        ]}
                                    >
                                        {selectedPlan === plan.id && (
                                            <View style={styles.radioInner} />
                                        )}
                                    </View>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Subscribe Button */}
                <View style={styles.subscribeSection}>
                    <TouchableOpacity style={styles.subscribeButton}>
                        <LinearGradient
                            colors={GRADIENTS.flat}
                            style={styles.subscribeButtonGradient}
                        >
                            <Text style={styles.subscribeButtonText}>
                                Subscribe Now
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>
                    <Text style={styles.disclaimer}>
                        Cancel anytime. Terms and conditions apply.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingTop: SIZES.sm,
        paddingBottom: SIZES.xxl,
        paddingHorizontal: SIZES.lg,
        position: 'relative',
    },
    closeButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'flex-end',
    },
    closeIcon: {
        fontSize: 20,
        color: COLORS.white,
        fontWeight: 'bold',
    },
    headerContent: {
        alignItems: 'center',
        marginTop: SIZES.md,
    },
    premiumBadge: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SIZES.lg,
        borderWidth: 3,
        borderColor: 'rgba(255, 255, 255, 0.4)',
    },
    premiumIcon: {
        fontSize: 40,
        color: COLORS.white,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: COLORS.white,
        marginBottom: SIZES.sm,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: SIZES.body,
        color: 'rgba(255, 255, 255, 0.9)',
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: SIZES.md,
    },
    featuresSection: {
        padding: SIZES.lg,
    },
    sectionTitle: {
        fontSize: SIZES.h3,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.md,
        letterSpacing: -0.3,
    },
    featuresGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        marginHorizontal: -SIZES.xs,
    },
    featureCard: {
        width: '50%',
        padding: SIZES.xs,
    },
    featureIconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: COLORS.beige,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SIZES.sm,
    },
    featureIcon: {
        fontSize: 24,
        color: COLORS.primary,
    },
    featureTitle: {
        fontSize: SIZES.bodySmall,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.xs - 4,
        letterSpacing: -0.2,
    },
    featureDescription: {
        fontSize: SIZES.caption,
        color: COLORS.gray,
        lineHeight: 16,
    },
    plansSection: {
        paddingHorizontal: SIZES.lg,
        marginTop: SIZES.md,
    },
    planCard: {
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radiusLg,
        padding: SIZES.md,
        marginBottom: SIZES.md,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
        position: 'relative',
        ...SHADOWS.small,
    },
    planCardSelected: {
        borderColor: COLORS.primary,
        ...SHADOWS.medium,
    },
    popularBadge: {
        position: 'absolute',
        top: -10,
        alignSelf: 'center',
        backgroundColor: COLORS.accent,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.xs - 2,
        borderRadius: SIZES.radiusFull,
    },
    popularText: {
        fontSize: 10,
        fontWeight: '800',
        color: COLORS.white,
        letterSpacing: 0.5,
    },
    planContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    planInfo: {
        flex: 1,
    },
    planDuration: {
        fontSize: SIZES.h4,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.xs - 4,
        letterSpacing: -0.3,
    },
    planPerMonth: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        marginBottom: SIZES.xs - 2,
    },
    savingsBadge: {
        alignSelf: 'flex-start',
        backgroundColor: COLORS.success + '20',
        paddingHorizontal: SIZES.sm,
        paddingVertical: 2,
        borderRadius: SIZES.radiusSm,
    },
    savingsText: {
        fontSize: SIZES.caption,
        fontWeight: '700',
        color: COLORS.success,
    },
    planPriceContainer: {
        alignItems: 'flex-end',
    },
    planPrice: {
        fontSize: SIZES.h3,
        fontWeight: '800',
        color: COLORS.black,
        marginBottom: SIZES.xs,
        letterSpacing: -0.5,
    },
    radioOuter: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
        alignItems: 'center',
        justifyContent: 'center',
    },
    radioOuterSelected: {
        borderColor: COLORS.primary,
    },
    radioInner: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: COLORS.primary,
    },
    subscribeSection: {
        padding: SIZES.lg,
        paddingTop: SIZES.md,
    },
    subscribeButton: {
        borderRadius: SIZES.radiusFull,
        overflow: 'hidden',
        marginBottom: SIZES.md,
        ...SHADOWS.medium,
    },
    subscribeButtonGradient: {
        paddingVertical: SIZES.md + SIZES.xs,
        alignItems: 'center',
    },
    subscribeButtonText: {
        color: COLORS.white,
        fontSize: SIZES.h4,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
    disclaimer: {
        fontSize: SIZES.caption,
        color: COLORS.gray,
        textAlign: 'center',
        lineHeight: 16,
    },
});

export default PremiumScreen;
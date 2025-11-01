import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    Dimensions,
    TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../constants/theme';

const { width, height } = Dimensions.get('window');
const CARD_WIDTH = width * 0.95;
// Account for top nav (66px), small padding (16px), action buttons (100px), and bottom tab bar (70px)
const CARD_HEIGHT = height - 220;

const SwipeCard = ({ data, mode }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const handleImageTap = (side) => {
        if (!data.images || data.images.length <= 1) return;

        if (side === 'right') {
            setCurrentImageIndex((prev) => (prev + 1) % data.images.length);
        } else {
            setCurrentImageIndex((prev) => (prev - 1 + data.images.length) % data.images.length);
        }
    };

    const renderRoommateCard = () => (
        <>
            {/* Image Section */}
            <View style={styles.imageContainer}>
                <TouchableOpacity
                    style={styles.imageTapLeft}
                    onPress={() => handleImageTap('left')}
                    activeOpacity={1}
                />
                <TouchableOpacity
                    style={styles.imageTapRight}
                    onPress={() => handleImageTap('right')}
                    activeOpacity={1}
                />

                <Image
                    source={{ uri: data.images?.[currentImageIndex] || data.image || 'https://via.placeholder.com/400' }}
                    style={styles.image}
                    resizeMode="cover"
                />

                {/* Gradient Overlay */}
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.3)']}
                    style={styles.imageGradient}
                />

                {/* Image Indicators */}
                {data.images && data.images.length > 1 && (
                    <View style={styles.imageIndicators}>
                        {data.images.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.indicator,
                                    currentImageIndex === index && styles.indicatorActive,
                                ]}
                            />
                        ))}
                    </View>
                )}

                {/* Verified Badge */}
                {data.verified && (
                    <View style={styles.verifiedBadge}>
                        <Text style={styles.verifiedText}>VERIFIED</Text>
                    </View>
                )}
            </View>

            {/* Scrollable Content */}
            <ScrollView
                style={styles.contentContainer}
                contentContainerStyle={styles.contentInner}
                showsVerticalScrollIndicator={false}
                bounces={false}
                overScrollMode="never"
            >
                {/* Name & Age */}
                <View style={styles.headerSection}>
                    <Text style={styles.name}>{data.name}</Text>
                    {data.age && <Text style={styles.age}>, {data.age}</Text>}
                </View>

                {/* Subtitle */}
                {data.subtitle && (
                    <Text style={styles.subtitle}>{data.subtitle}</Text>
                )}

                {/* Distance */}
                {data.distance && (
                    <Text style={styles.distance}>{data.distance}</Text>
                )}

                {/* Tags - Horizontal Scrollable */}
                {data.tags && data.tags.length > 0 && (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.tagsScrollContainer}
                        contentContainerStyle={styles.tagsContent}
                    >
                        {data.tags.map((tag, index) => (
                            <View key={index} style={styles.tag}>
                                <Text style={styles.tagText}>{typeof tag === 'string' ? tag : tag.text}</Text>
                            </View>
                        ))}
                    </ScrollView>
                )}

                {/* Lifestyle - Horizontal Scrollable */}
                {data.lifestyle && Object.keys(data.lifestyle).length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Lifestyle</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.lifestyleScroll}
                            contentContainerStyle={styles.lifestyleContent}
                        >
                            {Object.entries(data.lifestyle).map(([key, value], index) => (
                                <View key={index} style={styles.lifestyleCard}>
                                    <Text style={styles.lifestyleKey}>{key.charAt(0).toUpperCase() + key.slice(1)}</Text>
                                    <Text style={styles.lifestyleValue}>{value}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                )}

                {/* About */}
                {data.about && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>About</Text>
                        <Text style={styles.bodyText}>{data.about}</Text>
                    </View>
                )}

                {/* Occupation */}
                {data.occupation && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Work</Text>
                        <Text style={styles.bodyText}>{data.occupation}</Text>
                    </View>
                )}

                {/* Looking For */}
                {data.preferences && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Looking For</Text>
                        {data.preferences.location && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Location</Text>
                                <Text style={styles.infoValue}>{data.preferences.location}</Text>
                            </View>
                        )}
                        {data.preferences.budget && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Budget</Text>
                                <Text style={styles.infoValue}>{data.preferences.budget}</Text>
                            </View>
                        )}
                        {data.preferences.moveInDate && (
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Move-in</Text>
                                <Text style={styles.infoValue}>{data.preferences.moveInDate}</Text>
                            </View>
                        )}
                    </View>
                )}
            </ScrollView>
        </>
    );

    const renderFlatCard = () => (
        <>
            {/* Image Section */}
            <View style={styles.imageContainer}>
                <TouchableOpacity
                    style={styles.imageTapLeft}
                    onPress={() => handleImageTap('left')}
                    activeOpacity={1}
                />
                <TouchableOpacity
                    style={styles.imageTapRight}
                    onPress={() => handleImageTap('right')}
                    activeOpacity={1}
                />

                <Image
                    source={{ uri: data.images?.[currentImageIndex] || data.image || 'https://via.placeholder.com/400' }}
                    style={styles.image}
                    resizeMode="cover"
                />

                {/* Gradient Overlay */}
                <LinearGradient
                    colors={['transparent', 'rgba(0,0,0,0.3)']}
                    style={styles.imageGradient}
                />

                {/* Image Indicators */}
                {data.images && data.images.length > 1 && (
                    <View style={styles.imageIndicators}>
                        {data.images.map((_, index) => (
                            <View
                                key={index}
                                style={[
                                    styles.indicator,
                                    currentImageIndex === index && styles.indicatorActive,
                                ]}
                            />
                        ))}
                    </View>
                )}

                {/* Price Tag */}
                {data.rent && (
                    <View style={styles.priceTag}>
                        <Text style={styles.priceAmount}>₹{data.rent}</Text>
                        <Text style={styles.priceLabel}>/month</Text>
                    </View>
                )}
            </View>

            {/* Scrollable Content */}
            <ScrollView
                style={styles.contentContainer}
                contentContainerStyle={styles.contentInner}
                showsVerticalScrollIndicator={false}
                bounces={false}
                overScrollMode="never"
            >
                {/* Title */}
                <Text style={styles.flatTitle}>{data.title || data.name}</Text>

                {/* Location */}
                {data.location && (
                    <Text style={styles.distance}>{data.location}</Text>
                )}

                {/* Quick Stats */}
                {(data.bedrooms || data.area) && (
                    <View style={styles.statsContainer}>
                        {data.bedrooms && (
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{data.bedrooms}</Text>
                                <Text style={styles.statLabel}>Bedrooms</Text>
                            </View>
                        )}
                        {data.area && (
                            <View style={styles.statItem}>
                                <Text style={styles.statValue}>{data.area}</Text>
                                <Text style={styles.statLabel}>sq ft</Text>
                            </View>
                        )}
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>-</Text>
                            <Text style={styles.statLabel}>Available</Text>
                        </View>
                    </View>
                )}

                {/* Amenities - Horizontal Scrollable */}
                {data.amenities && data.amenities.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Amenities</Text>
                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.amenitiesScroll}
                            contentContainerStyle={styles.amenitiesContent}
                        >
                            {data.amenities.map((amenity, index) => (
                                <View key={index} style={styles.amenityChip}>
                                    <Text style={styles.amenityText}>{amenity}</Text>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                )}

                {/* Description */}
                {(data.description || data.about) && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>About this place</Text>
                        <Text style={styles.bodyText}>{data.description || data.about}</Text>
                    </View>
                )}

                {/* Posted By */}
                {data.postedBy && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Posted by</Text>
                        <View style={styles.posterContainer}>
                            <Image
                                source={{ uri: data.postedBy.image || 'https://via.placeholder.com/50' }}
                                style={styles.posterImage}
                            />
                            <View style={styles.posterInfo}>
                                <Text style={styles.posterName}>{data.postedBy.name}</Text>
                                <Text style={styles.posterRole}>{data.postedBy.role}</Text>
                            </View>
                        </View>
                    </View>
                )}

                {/* Distance */}
                {data.distance && (
                    <Text style={styles.distanceFooter}>{data.distance}</Text>
                )}
            </ScrollView>
        </>
    );

    return (
        <View style={styles.card}>
            {mode === 'flat' ? renderFlatCard() : renderRoommateCard()}
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        width: CARD_WIDTH,
        height: CARD_HEIGHT,
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radiusLg,
        overflow: 'hidden',
        ...SHADOWS.large,
    },
    imageContainer: {
        width: '100%',
        height: 300,
        position: 'relative',
        backgroundColor: COLORS.lightGray,
    },
    image: {
        width: '100%',
        height: '100%',
    },
    imageTapLeft: {
        position: 'absolute',
        left: 0,
        top: 0,
        bottom: 0,
        width: '40%',
        zIndex: 2,
    },
    imageTapRight: {
        position: 'absolute',
        right: 0,
        top: 0,
        bottom: 0,
        width: '60%',
        zIndex: 2,
    },
    imageGradient: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 100,
    },
    imageIndicators: {
        position: 'absolute',
        top: SIZES.sm,
        left: SIZES.md,
        right: SIZES.md,
        flexDirection: 'row',
        gap: 4,
        zIndex: 1,
    },
    indicator: {
        flex: 1,
        height: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.4)',
        borderRadius: 2,
    },
    indicatorActive: {
        backgroundColor: COLORS.white,
    },
    verifiedBadge: {
        position: 'absolute',
        top: SIZES.md,
        right: SIZES.md,
        backgroundColor: COLORS.primary,
        paddingHorizontal: SIZES.sm + 2,
        paddingVertical: SIZES.xs,
        borderRadius: SIZES.radiusFull,
        zIndex: 3,
    },
    verifiedText: {
        color: COLORS.white,
        fontSize: 10,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    priceTag: {
        position: 'absolute',
        bottom: SIZES.md,
        right: SIZES.md,
        backgroundColor: COLORS.white,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm,
        borderRadius: SIZES.radiusMd,
        flexDirection: 'row',
        alignItems: 'baseline',
        zIndex: 3,
        ...SHADOWS.medium,
    },
    priceAmount: {
        fontSize: SIZES.h3,
        fontWeight: '800',
        color: COLORS.black,
        marginRight: 2,
    },
    priceLabel: {
        fontSize: SIZES.caption,
        fontWeight: '600',
        color: COLORS.gray,
    },
    contentContainer: {
        flex: 1,
    },
    contentInner: {
        paddingHorizontal: SIZES.lg,
        paddingTop: SIZES.md,
        paddingBottom: SIZES.xl,
    },
    headerSection: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: SIZES.xs - 2,
    },
    name: {
        fontSize: 28,
        fontWeight: '700',
        color: COLORS.black,
        letterSpacing: -0.5,
    },
    age: {
        fontSize: 28,
        fontWeight: '400',
        color: COLORS.darkGray,
        letterSpacing: -0.5,
    },
    flatTitle: {
        fontSize: 26,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.xs,
        letterSpacing: -0.5,
    },
    subtitle: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        marginBottom: SIZES.xs - 2,
        lineHeight: 20,
    },
    distance: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        marginBottom: SIZES.md,
        fontWeight: '500',
    },
    distanceFooter: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        marginTop: SIZES.sm,
        marginBottom: SIZES.md,
        fontWeight: '500',
    },
    tagsScrollContainer: {
        marginBottom: SIZES.md,
    },
    tagsContent: {
        paddingRight: SIZES.lg,
        gap: SIZES.xs,
    },
    tag: {
        backgroundColor: COLORS.background,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.xs + 2,
        borderRadius: SIZES.radiusFull,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    tagText: {
        fontSize: SIZES.bodySmall - 1,
        color: COLORS.darkGray,
        fontWeight: '600',
        letterSpacing: 0.2,
    },
    section: {
        marginBottom: SIZES.lg,
    },
    sectionTitle: {
        fontSize: SIZES.body,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.sm,
        letterSpacing: -0.2,
    },
    bodyText: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        lineHeight: 22,
        letterSpacing: 0.1,
    },
    lifestyleScroll: {
        marginBottom: -SIZES.xs,
    },
    lifestyleContent: {
        paddingRight: SIZES.lg,
        gap: SIZES.sm,
    },
    lifestyleCard: {
        backgroundColor: COLORS.beige,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm + 2,
        borderRadius: SIZES.radiusMd,
        minWidth: 120,
    },
    lifestyleKey: {
        fontSize: SIZES.caption,
        color: COLORS.gray,
        fontWeight: '600',
        marginBottom: 2,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    lifestyleValue: {
        fontSize: SIZES.bodySmall,
        color: COLORS.black,
        fontWeight: '600',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: SIZES.xs + 2,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.background,
    },
    infoLabel: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        fontWeight: '600',
    },
    infoValue: {
        fontSize: SIZES.bodySmall,
        color: COLORS.black,
        fontWeight: '600',
    },
    statsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: COLORS.background,
        paddingVertical: SIZES.md,
        borderRadius: SIZES.radiusMd,
        marginBottom: SIZES.md,
    },
    statItem: {
        alignItems: 'center',
    },
    statValue: {
        fontSize: SIZES.h3,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: SIZES.caption,
        color: COLORS.gray,
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    amenitiesScroll: {
        marginBottom: -SIZES.xs,
    },
    amenitiesContent: {
        paddingRight: SIZES.lg,
        gap: SIZES.xs,
    },
    amenityChip: {
        backgroundColor: COLORS.background,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.xs + 2,
        borderRadius: SIZES.radiusFull,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    amenityText: {
        fontSize: SIZES.bodySmall - 1,
        color: COLORS.darkGray,
        fontWeight: '600',
    },
    posterContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        padding: SIZES.sm + 2,
        borderRadius: SIZES.radiusMd,
    },
    posterImage: {
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: SIZES.sm,
    },
    posterInfo: {
        flex: 1,
    },
    posterName: {
        fontSize: SIZES.body,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: 2,
    },
    posterRole: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        fontWeight: '500',
    },
});

export default SwipeCard;
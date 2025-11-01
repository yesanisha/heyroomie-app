import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Image,
    ScrollView,
    Dimensions,
} from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.9;
const CARD_HEIGHT = 550;

const SwipeCard = ({ data, mode }) => {
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const renderBadge = (text, icon) => (
        <View style={styles.badge}>
            {icon && <Text style={styles.badgeIcon}>{icon}</Text>}
            <Text style={styles.badgeText}>{text}</Text>
        </View>
    );

    const renderRoommateCard = () => (
        <>
            {/* Image Carousel */}
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: data.images?.[currentImageIndex] || data.image || 'https://via.placeholder.com/400' }}
                    style={styles.image}
                    resizeMode="cover"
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
            </View>

            {/* Profile Info */}
            <ScrollView style={styles.infoContainer} showsVerticalScrollIndicator={false}>
                <View style={styles.nameRow}>
                    <Text style={styles.name}>{data.name}{data.age ? `, ${data.age}` : ''}</Text>
                    {data.verified && <Text style={styles.verified}>✓</Text>}
                </View>

                <Text style={styles.subtitle}>{data.subtitle}</Text>

                {/* Tags/Badges */}
                {data.tags && data.tags.length > 0 && (
                    <View style={styles.badgesContainer}>
                        {data.tags.map((tag, index) => (
                            <View key={index}>
                                {typeof tag === 'string'
                                    ? renderBadge(tag)
                                    : renderBadge(tag.text, tag.icon)
                                }
                            </View>
                        ))}
                    </View>
                )}

                {/* About */}
                {data.about && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>About</Text>
                        <Text style={styles.aboutText}>{data.about}</Text>
                    </View>
                )}

                {/* Occupation */}
                {data.occupation && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>💼 Occupation</Text>
                        <Text style={styles.infoText}>{data.occupation}</Text>
                    </View>
                )}

                {/* Lifestyle */}
                {data.lifestyle && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🌟 Lifestyle</Text>
                        <View style={styles.lifestyleGrid}>
                            {Object.entries(data.lifestyle).map(([key, value]) => (
                                <Text key={key} style={styles.lifestyleItem}>
                                    {value}
                                </Text>
                            ))}
                        </View>
                    </View>
                )}

                {/* Preferences */}
                {data.preferences && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>🏠 Looking For</Text>
                        {data.preferences.location && <Text style={styles.infoText}>📍 {data.preferences.location}</Text>}
                        {data.preferences.budget && <Text style={styles.infoText}>💰 Budget: {data.preferences.budget}</Text>}
                        {data.preferences.moveInDate && <Text style={styles.infoText}>📅 Move-in: {data.preferences.moveInDate}</Text>}
                    </View>
                )}

                {/* Distance */}
                {data.distance && (
                    <Text style={styles.distanceText}>📍 {data.distance}</Text>
                )}
            </ScrollView>
        </>
    );

    const renderFlatCard = () => (
        <>
            {/* Image Carousel */}
            <View style={styles.imageContainer}>
                <Image
                    source={{ uri: data.images?.[currentImageIndex] || data.image || 'https://via.placeholder.com/400' }}
                    style={styles.image}
                    resizeMode="cover"
                />

                {/* Price Tag */}
                {data.rent && (
                    <View style={styles.priceTag}>
                        <Text style={styles.priceText}>₹{data.rent}/mo</Text>
                    </View>
                )}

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
            </View>

            {/* Flat Info */}
            <ScrollView style={styles.infoContainer} showsVerticalScrollIndicator={false}>
                <Text style={styles.flatTitle}>{data.title || data.name}</Text>
                <Text style={styles.subtitle}>📍 {data.location}</Text>

                {/* Flat Details */}
                {(data.bedrooms || data.area) && (
                    <View style={styles.flatDetails}>
                        {data.bedrooms && (
                            <View style={styles.flatDetailItem}>
                                <Text style={styles.flatDetailLabel}>🛏️ {data.bedrooms} BHK</Text>
                            </View>
                        )}
                        {data.area && (
                            <View style={styles.flatDetailItem}>
                                <Text style={styles.flatDetailLabel}>📏 {data.area} sqft</Text>
                            </View>
                        )}
                        <View style={styles.flatDetailItem}>
                            <Text style={styles.flatDetailLabel}>🚇 Near Metro</Text>
                        </View>
                    </View>
                )}

                {/* Amenities */}
                {data.amenities && data.amenities.length > 0 && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>✨ Amenities</Text>
                        <View style={styles.amenitiesGrid}>
                            {data.amenities.map((amenity, index) => (
                                <View key={index}>{renderBadge(amenity)}</View>
                            ))}
                        </View>
                    </View>
                )}

                {/* Description */}
                {(data.description || data.about) && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>About this place</Text>
                        <Text style={styles.aboutText}>{data.description || data.about}</Text>
                    </View>
                )}

                {/* Posted By */}
                {data.postedBy && (
                    <View style={styles.section}>
                        <Text style={styles.sectionTitle}>Posted by</Text>
                        <View style={styles.posterInfo}>
                            <Image
                                source={{ uri: data.postedBy.image || 'https://via.placeholder.com/50' }}
                                style={styles.posterImage}
                            />
                            <View>
                                <Text style={styles.posterName}>{data.postedBy.name}</Text>
                                <Text style={styles.posterRole}>{data.postedBy.role}</Text>
                            </View>
                        </View>
                    </View>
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
    },
    image: {
        width: '100%',
        height: '100%',
    },
    imageIndicators: {
        position: 'absolute',
        top: SIZES.md,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 6,
    },
    indicator: {
        width: 30,
        height: 3,
        backgroundColor: 'rgba(255, 255, 255, 0.5)',
        borderRadius: 2,
    },
    indicatorActive: {
        backgroundColor: COLORS.white,
    },
    priceTag: {
        position: 'absolute',
        bottom: SIZES.md,
        right: SIZES.md,
        backgroundColor: COLORS.primary,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm,
        borderRadius: SIZES.radiusMd,
    },
    priceText: {
        color: COLORS.white,
        fontSize: SIZES.h4,
        fontWeight: 'bold',
    },
    infoContainer: {
        flex: 1,
        padding: SIZES.md,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SIZES.xs,
    },
    name: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.black,
        marginRight: SIZES.sm,
    },
    verified: {
        fontSize: 20,
        color: COLORS.primary,
    },
    flatTitle: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SIZES.xs,
    },
    subtitle: {
        fontSize: SIZES.body,
        color: COLORS.gray,
        marginBottom: SIZES.md,
    },
    badgesContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SIZES.sm,
        marginBottom: SIZES.md,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.beige,
        paddingHorizontal: SIZES.sm + 2,
        paddingVertical: SIZES.xs + 2,
        borderRadius: SIZES.radiusFull,
    },
    badgeIcon: {
        marginRight: 4,
        fontSize: 14,
    },
    badgeText: {
        fontSize: SIZES.caption,
        color: COLORS.darkGray,
        fontWeight: '600',
    },
    section: {
        marginBottom: SIZES.md,
    },
    sectionTitle: {
        fontSize: SIZES.body,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SIZES.xs,
    },
    aboutText: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        lineHeight: 20,
    },
    infoText: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        marginBottom: SIZES.xs - 2,
    },
    distanceText: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        marginTop: SIZES.sm,
    },
    lifestyleGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SIZES.sm,
    },
    lifestyleItem: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        backgroundColor: COLORS.background,
        paddingHorizontal: SIZES.sm,
        paddingVertical: SIZES.xs,
        borderRadius: SIZES.radiusSm,
    },
    flatDetails: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        backgroundColor: COLORS.background,
        padding: SIZES.md,
        borderRadius: SIZES.radiusMd,
        marginBottom: SIZES.md,
    },
    flatDetailItem: {
        alignItems: 'center',
    },
    flatDetailLabel: {
        fontSize: SIZES.bodySmall,
        fontWeight: '600',
        color: COLORS.black,
    },
    amenitiesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SIZES.sm,
    },
    posterInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: SIZES.sm,
    },
    posterImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
    },
    posterName: {
        fontSize: SIZES.body,
        fontWeight: '600',
        color: COLORS.black,
    },
    posterRole: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
    },
});

export default SwipeCard;

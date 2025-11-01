import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    Image,
    TouchableOpacity,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../constants/theme';

const FavoritesScreen = ({ navigation }) => {
    const favorites = [
        {
            id: 1,
            name: 'Anisha',
            age: 21,
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
            subtitle: 'Looking for female roommate | Budget ₹12k',
            distance: '2.5 km away',
            superLiked: true,
        },
        {
            id: 2,
            name: 'Priya',
            age: 24,
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
            subtitle: 'Software Engineer | Budget ₹15k',
            distance: '3.8 km away',
            superLiked: false,
        },
        {
            id: 3,
            name: 'Rahul',
            age: 26,
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
            subtitle: 'Startup Founder | Budget ₹20k',
            distance: '1.2 km away',
            superLiked: true,
        },
    ];

    const renderFavoriteCard = ({ item }) => (
        <TouchableOpacity
            style={styles.card}
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.9}
        >
            <Image source={{ uri: item.image }} style={styles.imageBox} />

            <View style={styles.cardContent}>
                <View style={styles.cardHeader}>
                    <Text style={styles.name}>
                        {item.name}, {item.age}
                    </Text>
                    {item.superLiked && (
                        <View style={styles.superLikeBadge}>
                            <Text style={styles.superLikeIcon}>★</Text>
                        </View>
                    )}
                </View>
                <Text style={styles.subtitle} numberOfLines={2}>
                    {item.subtitle}
                </Text>
                <Text style={styles.distance}>{item.distance}</Text>
            </View>
        </TouchableOpacity>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
                <Text style={styles.emptyIcon}>♥</Text>
            </View>
            <Text style={styles.emptyTitle}>No Favorites Yet</Text>
            <Text style={styles.emptySubtitle}>
                Start swiping and add people to your favorites list
            </Text>
            <TouchableOpacity
                style={styles.browseButton}
                onPress={() => navigation.navigate('Home')}
            >
                <LinearGradient
                    colors={GRADIENTS.flat}
                    style={styles.browseButtonGradient}
                >
                    <Text style={styles.browseButtonText}>Start Browsing</Text>
                </LinearGradient>
            </TouchableOpacity>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Favorites</Text>
                <Text style={styles.headerSubtitle}>
                    {favorites.length} {favorites.length === 1 ? 'person' : 'people'}
                </Text>
            </View>

            {/* Content */}
            <FlatList
                data={favorites}
                renderItem={renderFavoriteCard}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={[
                    styles.listContent,
                    favorites.length === 0 && styles.emptyListContent,
                ]}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={renderEmptyState}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingHorizontal: SIZES.lg,
        paddingTop: SIZES.md,
        paddingBottom: SIZES.lg,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: COLORS.black,
        marginBottom: SIZES.xs - 2,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        fontWeight: '500',
    },
    listContent: {
        padding: SIZES.lg,
    },
    emptyListContent: {
        flexGrow: 1,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: SIZES.radiusLg,
        marginBottom: SIZES.md,
        overflow: 'hidden',
        padding: SIZES.md,
        ...SHADOWS.medium,
    },
    imageBox: {
        width: 90,
        height: 90,
        borderRadius: SIZES.radiusSm,
        backgroundColor: COLORS.lightGray,
        marginRight: SIZES.md,
    },
    cardContent: {
        flex: 1,
        justifyContent: 'center',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.xs,
    },
    name: {
        fontSize: SIZES.h4,
        fontWeight: '700',
        color: COLORS.black,
        letterSpacing: -0.3,
    },
    superLikeBadge: {
        backgroundColor: COLORS.accent,
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
    },
    superLikeIcon: {
        fontSize: 16,
        color: COLORS.white,
    },
    subtitle: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        marginBottom: 3,
        lineHeight: 18,
    },
    distance: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        fontWeight: '500',
    },
    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: SIZES.xl,
    },
    emptyIconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: COLORS.beige,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: SIZES.lg,
    },
    emptyIcon: {
        fontSize: 48,
        color: COLORS.primary,
    },
    emptyTitle: {
        fontSize: SIZES.h2,
        fontWeight: '700',
        color: COLORS.black,
        marginBottom: SIZES.xs,
        textAlign: 'center',
    },
    emptySubtitle: {
        fontSize: SIZES.body,
        color: COLORS.gray,
        textAlign: 'center',
        marginBottom: SIZES.xl,
        lineHeight: 22,
    },
    browseButton: {
        borderRadius: SIZES.radiusFull,
        overflow: 'hidden',
        ...SHADOWS.medium,
    },
    browseButtonGradient: {
        paddingHorizontal: SIZES.xl,
        paddingVertical: SIZES.md + SIZES.xs,
    },
    browseButtonText: {
        color: COLORS.white,
        fontSize: SIZES.body,
        fontWeight: '700',
        letterSpacing: 0.3,
    },
});

export default FavoritesScreen;

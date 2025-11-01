import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, SIZES, SHADOWS } from '../constants/theme.js';

const ProfileScreen = ({ navigation }) => {
    const userProfile = {
        name: 'Sarah Johnson',
        age: 23,
        image: 'https://via.placeholder.com/120',
        verified: true,
        occupation: 'Product Designer at Google',
        bio: "Creative soul who loves cooking, painting, and weekend hikes. Looking for a clean and friendly roommate to share good vibes with!",
        lifestyle: {
            smoking: '🚭 Non-Smoker',
            pets: '🐶 Pet Friendly',
            cleanliness: '✨ Very Clean',
            sleep: '🌙 Night Owl',
            diet: '🥗 Vegetarian',
            work: '🏢 Work from Home',
        },
        preferences: {
            location: 'Koramangala, Bangalore',
            budget: '₹10,000 - ₹15,000',
            moveInDate: 'December 2025',
            gender: 'Female preferred',
        },
        photos: [
            'https://via.placeholder.com/150',
            'https://via.placeholder.com/150',
            'https://via.placeholder.com/150',
            'https://via.placeholder.com/150',
        ],
    };

    const ProfileSection = ({ title, children }) => (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>{title}</Text>
            {children}
        </View>
    );

    const InfoRow = ({ label, value }) => (
        <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>{label}</Text>
            <Text style={styles.infoValue}>{value}</Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backIcon}>←</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Profile</Text>
                <TouchableOpacity
                    style={styles.settingsButton}
                    onPress={() => navigation.navigate('Settings')}
                >
                    <Text style={styles.settingsIcon}>⚙️</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Profile Header */}
                <View style={styles.profileHeader}>
                    <View style={styles.avatarContainer}>
                        <Image
                            source={{ uri: userProfile.image }}
                            style={styles.avatar}
                        />
                        <TouchableOpacity style={styles.editAvatarButton}>
                            <Text style={styles.editAvatarIcon}>📷</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.nameContainer}>
                        <Text style={styles.name}>
                            {userProfile.name}, {userProfile.age}
                        </Text>
                        {userProfile.verified && (
                            <Text style={styles.verifiedBadge}>✓</Text>
                        )}
                    </View>

                    <Text style={styles.occupation}>{userProfile.occupation}</Text>

                    <TouchableOpacity
                        style={styles.editProfileButton}
                        onPress={() => navigation.navigate('EditProfile')}
                    >
                        <Text style={styles.editProfileText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* About Me */}
                <ProfileSection title="About Me">
                    <Text style={styles.bioText}>{userProfile.bio}</Text>
                </ProfileSection>

                {/* Lifestyle Tags */}
                <ProfileSection title="Lifestyle">
                    <View style={styles.lifestyleGrid}>
                        {Object.values(userProfile.lifestyle).map((item, index) => (
                            <View key={index} style={styles.lifestyleTag}>
                                <Text style={styles.lifestyleText}>{item}</Text>
                            </View>
                        ))}
                    </View>
                </ProfileSection>

                {/* Preferences */}
                <ProfileSection title="My Preferences">
                    <InfoRow label="📍 Location" value={userProfile.preferences.location} />
                    <InfoRow label="💰 Budget" value={userProfile.preferences.budget} />
                    <InfoRow label="📅 Move-in Date" value={userProfile.preferences.moveInDate} />
                    <InfoRow label="👥 Gender Preference" value={userProfile.preferences.gender} />
                </ProfileSection>

                {/* Photos */}
                <ProfileSection title="Photos">
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.photosContainer}
                    >
                        {userProfile.photos.map((photo, index) => (
                            <View key={index} style={styles.photoWrapper}>
                                <Image source={{ uri: photo }} style={styles.photo} />
                                <TouchableOpacity style={styles.deletePhotoButton}>
                                    <Text style={styles.deletePhotoIcon}>✕</Text>
                                </TouchableOpacity>
                            </View>
                        ))}
                        <TouchableOpacity style={styles.addPhotoButton}>
                            <Text style={styles.addPhotoIcon}>+</Text>
                            <Text style={styles.addPhotoText}>Add Photo</Text>
                        </TouchableOpacity>
                    </ScrollView>
                </ProfileSection>

                {/* Action Buttons */}
                <View style={styles.actionsSection}>
                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => navigation.navigate('Matches')}
                    >
                        <Text style={styles.actionIcon}>💛</Text>
                        <Text style={styles.actionText}>My Matches</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.actionButton}
                        onPress={() => navigation.navigate('Settings')}
                    >
                        <Text style={styles.actionIcon}>⚙️</Text>
                        <Text style={styles.actionText}>Settings</Text>
                    </TouchableOpacity>
                </View>

                {/* Logout Button */}
                <TouchableOpacity style={styles.logoutButton}>
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <View style={styles.bottomPadding} />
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backIcon: {
        fontSize: 24,
        color: COLORS.black,
    },
    headerTitle: {
        fontSize: SIZES.h4,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    settingsButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    settingsIcon: {
        fontSize: 20,
    },
    scrollView: {
        flex: 1,
    },
    profileHeader: {
        backgroundColor: COLORS.white,
        alignItems: 'center',
        paddingVertical: SIZES.xl,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: SIZES.md,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 3,
        borderColor: COLORS.primary,
    },
    editAvatarButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: COLORS.white,
    },
    editAvatarIcon: {
        fontSize: 16,
    },
    nameContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SIZES.xs,
    },
    name: {
        fontSize: SIZES.h3,
        fontWeight: 'bold',
        color: COLORS.black,
        marginRight: SIZES.xs,
    },
    verifiedBadge: {
        fontSize: 20,
        color: COLORS.primary,
    },
    occupation: {
        fontSize: SIZES.body,
        color: COLORS.gray,
        marginBottom: SIZES.md,
    },
    editProfileButton: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SIZES.xl,
        paddingVertical: SIZES.sm,
        borderRadius: SIZES.radiusFull,
    },
    editProfileText: {
        color: COLORS.white,
        fontSize: SIZES.body,
        fontWeight: '600',
    },
    section: {
        backgroundColor: COLORS.white,
        marginTop: SIZES.sm,
        padding: SIZES.md,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    sectionTitle: {
        fontSize: SIZES.body,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SIZES.sm,
    },
    bioText: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        lineHeight: 20,
    },
    lifestyleGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SIZES.sm,
    },
    lifestyleTag: {
        backgroundColor: COLORS.beige,
        paddingHorizontal: SIZES.sm + 2,
        paddingVertical: SIZES.xs + 2,
        borderRadius: SIZES.radiusFull,
    },
    lifestyleText: {
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        fontWeight: '500',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: SIZES.xs,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    infoLabel: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
    },
    infoValue: {
        fontSize: SIZES.bodySmall,
        color: COLORS.black,
        fontWeight: '600',
    },
    photosContainer: {
        paddingVertical: SIZES.sm,
        gap: SIZES.sm,
    },
    photoWrapper: {
        position: 'relative',
        marginRight: SIZES.sm,
    },
    photo: {
        width: 100,
        height: 120,
        borderRadius: SIZES.radiusMd,
    },
    deletePhotoButton: {
        position: 'absolute',
        top: 4,
        right: 4,
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: COLORS.error,
        justifyContent: 'center',
        alignItems: 'center',
    },
    deletePhotoIcon: {
        color: COLORS.white,
        fontSize: 14,
        fontWeight: 'bold',
    },
    addPhotoButton: {
        width: 100,
        height: 120,
        borderRadius: SIZES.radiusMd,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    addPhotoIcon: {
        fontSize: 32,
        color: COLORS.gray,
        marginBottom: 4,
    },
    addPhotoText: {
        fontSize: SIZES.caption,
        color: COLORS.gray,
    },
    actionsSection: {
        flexDirection: 'row',
        gap: SIZES.md,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.lg,
    },
    actionButton: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: SIZES.md,
        borderRadius: SIZES.radiusMd,
        alignItems: 'center',
        ...SHADOWS.small,
    },
    actionIcon: {
        fontSize: 28,
        marginBottom: SIZES.xs,
    },
    actionText: {
        fontSize: SIZES.bodySmall,
        color: COLORS.black,
        fontWeight: '600',
    },
    logoutButton: {
        marginHorizontal: SIZES.md,
        backgroundColor: COLORS.white,
        paddingVertical: SIZES.md,
        borderRadius: SIZES.radiusMd,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.error,
    },
    logoutText: {
        color: COLORS.error,
        fontSize: SIZES.body,
        fontWeight: '600',
    },
    bottomPadding: {
        height: SIZES.xl,
    },
});

export default ProfileScreen;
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

import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const MessagesScreen = ({ navigation }) => {
    // Sample data - in production, this would come from your state management
    const conversations = [
        {
            id: 1,
            user: {
                name: 'Anisha',
                image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100',
                isOnline: true,
            },
            lastMessage: 'That sounds great! When can we schedule a viewing?',
            timestamp: '2m ago',
            unread: 2,
        },
        {
            id: 2,
            user: {
                name: 'Priya',
                image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100',
                isOnline: false,
            },
            lastMessage: 'I\'m looking at early December. Would that work?',
            timestamp: '1h ago',
            unread: 0,
        },
        {
            id: 3,
            user: {
                name: 'Rahul',
                image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
                isOnline: true,
            },
            lastMessage: 'Perfect! Let me know if you have any questions',
            timestamp: '3h ago',
            unread: 0,
        },
        {
            id: 4,
            user: {
                name: 'Aditya',
                image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
                isOnline: false,
            },
            lastMessage: 'The flat is available from next month',
            timestamp: '1d ago',
            unread: 1,
        },
    ];

    const renderConversation = ({ item }) => (
        <TouchableOpacity
            style={styles.conversationCard}
            onPress={() => navigation.navigate('Chat', { matchData: item.user })}
            activeOpacity={0.7}
        >
            <View style={styles.avatarContainer}>
                <Image source={{ uri: item.user.image }} style={styles.avatar} />
                {item.user.isOnline && <View style={styles.onlineDot} />}
            </View>

            <View style={styles.conversationContent}>
                <View style={styles.conversationHeader}>
                    <Text style={styles.userName}>{item.user.name}</Text>
                    <Text style={styles.timestamp}>{item.timestamp}</Text>
                </View>
                <View style={styles.messageRow}>
                    <Text
                        style={[styles.lastMessage, item.unread > 0 && styles.unreadMessage]}
                        numberOfLines={1}
                    >
                        {item.lastMessage}
                    </Text>
                    {item.unread > 0 && (
                        <View style={styles.unreadBadge}>
                            <Text style={styles.unreadText}>{item.unread}</Text>
                        </View>
                    )}
                </View>
            </View>
        </TouchableOpacity>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
                <Text style={styles.emptyIcon}>💬</Text>
            </View>
            <Text style={styles.emptyTitle}>No Messages Yet</Text>
            <Text style={styles.emptySubtitle}>
                Start connecting with people to begin conversations
            </Text>
        </View>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Messages</Text>
                <Text style={styles.headerSubtitle}>
                    {conversations.filter(c => c.unread > 0).length > 0
                        ? `${conversations.filter(c => c.unread > 0).length} unread`
                        : 'All caught up'}
                </Text>
            </View>

            {/* Conversations List */}
            <FlatList
                data={conversations}
                renderItem={renderConversation}
                keyExtractor={(item) => item.id.toString()}
                contentContainerStyle={[
                    styles.listContent,
                    conversations.length === 0 && styles.emptyListContent,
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
        paddingTop: SIZES.xs,
    },
    emptyListContent: {
        flexGrow: 1,
    },
    conversationCard: {
        flexDirection: 'row',
        paddingVertical: SIZES.md,
        paddingHorizontal: SIZES.lg,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.background,
    },
    avatarContainer: {
        position: 'relative',
        marginRight: SIZES.md,
    },
    avatar: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.lightGray,
    },
    onlineDot: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: COLORS.success,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    conversationContent: {
        flex: 1,
        justifyContent: 'center',
    },
    conversationHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SIZES.xs - 2,
    },
    userName: {
        fontSize: SIZES.body,
        fontWeight: '700',
        color: COLORS.black,
        letterSpacing: -0.2,
    },
    timestamp: {
        fontSize: SIZES.caption,
        color: COLORS.gray,
        fontWeight: '500',
    },
    messageRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    lastMessage: {
        flex: 1,
        fontSize: SIZES.bodySmall,
        color: COLORS.darkGray,
        lineHeight: 18,
    },
    unreadMessage: {
        fontWeight: '600',
        color: COLORS.black,
    },
    unreadBadge: {
        backgroundColor: COLORS.primary,
        minWidth: 20,
        height: 20,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 6,
        marginLeft: SIZES.xs,
    },
    unreadText: {
        color: COLORS.white,
        fontSize: 11,
        fontWeight: '700',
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
        lineHeight: 22,
    },
});

export default MessagesScreen;
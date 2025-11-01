import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    FlatList,
    Image,
    KeyboardAvoidingView,
    Platform,
    StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, SIZES, SHADOWS } from '../constants/theme';

const ChatScreen = ({ route, navigation }) => {
    const { user, matchData } = route.params || {};

    // Use user if passed from MatchScreen, otherwise use matchData
    const chatUser = user || matchData || {
        id: 1,
        name: 'Anisha',
        image: 'https://via.placeholder.com/50',
        isOnline: true,
    };

    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: 'Hey! I saw your profile and we seem like a great match!',
            sender: 'other',
            timestamp: '10:30 AM',
        },
        {
            id: 2,
            text: 'Hi! Yes, I think so too! When are you looking to move in?',
            sender: 'me',
            timestamp: '10:32 AM',
        },
        {
            id: 3,
            text: 'I\'m looking at early December. Would that work for you?',
            sender: 'other',
            timestamp: '10:35 AM',
        },
        {
            id: 4,
            text: 'Perfect! That\'s exactly what I had in mind. Should we schedule a video call to discuss more details?',
            sender: 'me',
            timestamp: '10:38 AM',
        },
    ]);

    const sendMessage = () => {
        if (message.trim()) {
            const newMessage = {
                id: messages.length + 1,
                text: message,
                sender: 'me',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            };
            setMessages([...messages, newMessage]);
            setMessage('');
        }
    };

    const renderMessage = ({ item }) => {
        const isMe = item.sender === 'me';

        return (
            <View style={[styles.messageContainer, isMe && styles.myMessageContainer]}>
                {!isMe && (
                    <Image
                        source={{ uri: chatUser.image }}
                        style={styles.messageAvatar}
                    />
                )}
                <View style={[styles.messageBubble, isMe ? styles.myMessageBubble : styles.otherMessageBubble]}>
                    <Text style={[styles.messageText, isMe && styles.myMessageText]}>
                        {item.text}
                    </Text>
                    <Text style={[styles.timestamp, isMe && styles.myTimestamp]}>
                        {item.timestamp}
                    </Text>
                </View>
            </View>
        );
    };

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

                <View style={styles.headerCenter}>
                    <Image
                        source={{ uri: chatUser.image }}
                        style={styles.headerAvatar}
                    />
                    <View style={styles.headerInfo}>
                        <Text style={styles.headerName}>{chatUser.name}</Text>
                        {chatUser.isOnline && (
                            <View style={styles.onlineStatus}>
                                <View style={styles.onlineDot} />
                                <Text style={styles.onlineText}>Online</Text>
                            </View>
                        )}
                    </View>
                </View>

                <TouchableOpacity style={styles.menuButton}>
                    <Text style={styles.menuIcon}>⋮</Text>
                </TouchableOpacity>
            </View>

            {/* Messages */}
            <FlatList
                data={messages}
                renderItem={renderMessage}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.messagesContainer}
                showsVerticalScrollIndicator={false}
            />

            {/* Input Area */}
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
                <View style={styles.inputContainer}>
                    <TouchableOpacity style={styles.attachButton}>
                        <Text style={styles.attachIcon}>📎</Text>
                    </TouchableOpacity>

                    <TextInput
                        style={styles.input}
                        placeholder="Type a message..."
                        placeholderTextColor={COLORS.gray}
                        value={message}
                        onChangeText={setMessage}
                        multiline
                    />

                    <TouchableOpacity
                        style={[styles.sendButton, !message.trim() && styles.sendButtonDisabled]}
                        onPress={sendMessage}
                        disabled={!message.trim()}
                    >
                        <Text style={styles.sendIcon}>➤</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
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
    headerCenter: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: SIZES.sm,
    },
    headerAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: SIZES.sm,
    },
    headerInfo: {
        flex: 1,
    },
    headerName: {
        fontSize: SIZES.body,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: 2,
    },
    onlineStatus: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    onlineDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: COLORS.success,
        marginRight: 4,
    },
    onlineText: {
        fontSize: SIZES.caption,
        color: COLORS.gray,
    },
    menuButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuIcon: {
        fontSize: 24,
        color: COLORS.gray,
    },
    messagesContainer: {
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.md,
    },
    messageContainer: {
        flexDirection: 'row',
        marginBottom: SIZES.md,
        alignItems: 'flex-end',
    },
    myMessageContainer: {
        justifyContent: 'flex-end',
    },
    messageAvatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
        marginRight: SIZES.sm,
    },
    messageBubble: {
        maxWidth: '75%',
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm + 2,
        borderRadius: SIZES.radiusLg,
    },
    otherMessageBubble: {
        backgroundColor: COLORS.white,
        borderBottomLeftRadius: 4,
    },
    myMessageBubble: {
        backgroundColor: COLORS.primary,
        borderBottomRightRadius: 4,
    },
    messageText: {
        fontSize: SIZES.body,
        color: COLORS.black,
        lineHeight: 20,
        marginBottom: 4,
    },
    myMessageText: {
        color: COLORS.white,
    },
    timestamp: {
        fontSize: SIZES.caption - 1,
        color: COLORS.gray,
    },
    myTimestamp: {
        color: COLORS.white,
        opacity: 0.8,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.lightGray,
    },
    attachButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SIZES.xs,
    },
    attachIcon: {
        fontSize: 20,
    },
    input: {
        flex: 1,
        backgroundColor: COLORS.background,
        borderRadius: SIZES.radiusFull,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm,
        fontSize: SIZES.body,
        color: COLORS.black,
        maxHeight: 100,
    },
    sendButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: SIZES.xs,
    },
    sendButtonDisabled: {
        backgroundColor: COLORS.lightGray,
    },
    sendIcon: {
        fontSize: 20,
        color: COLORS.white,
    },
});

export default ChatScreen;
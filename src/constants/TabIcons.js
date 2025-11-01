import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { COLORS } from './src/constants/theme';

const TabIcon = ({ focused, label }) => {
    const icons = {
        Home: focused
            ? require('./src/assets/icons/home-filled.png')
            : require('./src/assets/icons/home-outline.png'),
        Favorites: focused
            ? require('./src/assets/icons/heart-filled.png')
            : require('./src/assets/icons/heart-outline.png'),
        Messages: focused
            ? require('./src/assets/icons/chat-filled.png')
            : require('./src/assets/icons/chat-outline.png'),
        Profile: focused
            ? require('./src/assets/icons/profile-filled.png')
            : require('./src/assets/icons/profile-outline.png'),
    };

    return (
        <View style={styles.tabIconContainer}>
            <Image source={icons[label]} style={styles.tabIconImage} resizeMode="contain" />
            <Text style={[styles.tabLabel, focused && styles.tabLabelFocused]}>
                {label}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    tabIconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    tabIconImage: {
        width: 26,
        height: 26,
        marginBottom: 2,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: '600',
        color: COLORS.gray,
    },
    tabLabelFocused: {
        color: COLORS.primary,
        fontWeight: '700',
    },
});

export default TabIcon;

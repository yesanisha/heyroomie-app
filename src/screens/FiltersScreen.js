import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    TextInput,
    StatusBar,
    Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { COLORS, SIZES, SHADOWS } from '../constants/theme.js';

const FiltersScreen = ({ navigation }) => {
    const [budgetMin, setBudgetMin] = useState('10000');
    const [budgetMax, setBudgetMax] = useState('15000');
    const [location, setLocation] = useState('Koramangala, Bangalore');
    const [genderPreference, setGenderPreference] = useState('any');
    const [moveInDate, setMoveInDate] = useState('December 2025');

    // Lifestyle filters
    const [petFriendly, setPetFriendly] = useState(true);
    const [nonSmoker, setNonSmoker] = useState(true);
    const [vegetarian, setVegetarian] = useState(false);
    const [nightOwl, setNightOwl] = useState(false);

    const handleApply = () => {
        // Apply filters logic here
        navigation.goBack();
    };

    const handleReset = () => {
        setBudgetMin('0');
        setBudgetMax('50000');
        setLocation('');
        setGenderPreference('any');
        setMoveInDate('');
        setPetFriendly(false);
        setNonSmoker(false);
        setVegetarian(false);
        setNightOwl(false);
    };

    const FilterSection = ({ title, children }) => (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>{title}</Text>
            {children}
        </View>
    );

    const GenderOption = ({ label, value, selected, onPress }) => (
        <TouchableOpacity
            style={[styles.genderOption, selected && styles.genderOptionSelected]}
            onPress={() => onPress(value)}
            activeOpacity={0.7}
        >
            <Text style={[styles.genderText, selected && styles.genderTextSelected]}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    const ToggleFilter = ({ label, icon, value, onValueChange }) => (
        <View style={styles.toggleFilter}>
            <View style={styles.toggleLeft}>
                <Text style={styles.toggleIcon}>{icon}</Text>
                <Text style={styles.toggleLabel}>{label}</Text>
            </View>
            <Switch
                value={value}
                onValueChange={onValueChange}
                trackColor={{ false: COLORS.lightGray, true: COLORS.primaryLight }}
                thumbColor={value ? COLORS.primary : COLORS.white}
            />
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
                <Text style={styles.headerTitle}>Filters</Text>
                <TouchableOpacity
                    style={styles.resetButton}
                    onPress={handleReset}
                >
                    <Text style={styles.resetText}>Reset</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                {/* Location */}
                <FilterSection title="📍 Location">
                    <TextInput
                        style={styles.input}
                        placeholder="Enter location (e.g., Koramangala)"
                        placeholderTextColor={COLORS.gray}
                        value={location}
                        onChangeText={setLocation}
                    />
                </FilterSection>

                {/* Budget Range */}
                <FilterSection title="💰 Budget Range">
                    <View style={styles.budgetRow}>
                        <View style={styles.budgetInput}>
                            <Text style={styles.budgetLabel}>Min</Text>
                            <TextInput
                                style={styles.budgetField}
                                placeholder="₹0"
                                placeholderTextColor={COLORS.gray}
                                value={budgetMin}
                                onChangeText={setBudgetMin}
                                keyboardType="numeric"
                            />
                        </View>

                        <Text style={styles.budgetSeparator}>-</Text>

                        <View style={styles.budgetInput}>
                            <Text style={styles.budgetLabel}>Max</Text>
                            <TextInput
                                style={styles.budgetField}
                                placeholder="₹50,000"
                                placeholderTextColor={COLORS.gray}
                                value={budgetMax}
                                onChangeText={setBudgetMax}
                                keyboardType="numeric"
                            />
                        </View>
                    </View>
                    <Text style={styles.budgetHint}>
                        ₹{budgetMin || '0'} - ₹{budgetMax || '50,000'} per month
                    </Text>
                </FilterSection>

                {/* Gender Preference */}
                <FilterSection title="👥 Gender Preference">
                    <View style={styles.genderOptions}>
                        <GenderOption
                            label="Any"
                            value="any"
                            selected={genderPreference === 'any'}
                            onPress={setGenderPreference}
                        />
                        <GenderOption
                            label="Male"
                            value="male"
                            selected={genderPreference === 'male'}
                            onPress={setGenderPreference}
                        />
                        <GenderOption
                            label="Female"
                            value="female"
                            selected={genderPreference === 'female'}
                            onPress={setGenderPreference}
                        />
                    </View>
                </FilterSection>

                {/* Move-in Date */}
                <FilterSection title="📅 Move-in Date">
                    <TextInput
                        style={styles.input}
                        placeholder="e.g., December 2025"
                        placeholderTextColor={COLORS.gray}
                        value={moveInDate}
                        onChangeText={setMoveInDate}
                    />
                </FilterSection>

                {/* Lifestyle Preferences */}
                <FilterSection title="🌟 Lifestyle Preferences">
                    <ToggleFilter
                        label="Pet Friendly"
                        icon="🐕"
                        value={petFriendly}
                        onValueChange={setPetFriendly}
                    />
                    <ToggleFilter
                        label="Non-Smoker"
                        icon="🚭"
                        value={nonSmoker}
                        onValueChange={setNonSmoker}
                    />
                    <ToggleFilter
                        label="Vegetarian"
                        icon="🥗"
                        value={vegetarian}
                        onValueChange={setVegetarian}
                    />
                    <ToggleFilter
                        label="Night Owl"
                        icon="🌙"
                        value={nightOwl}
                        onValueChange={setNightOwl}
                    />
                </FilterSection>

                <View style={styles.bottomPadding} />
            </ScrollView>

            {/* Apply Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.applyButton}
                    onPress={handleApply}
                    activeOpacity={0.8}
                >
                    <Text style={styles.applyButtonText}>Apply Filters</Text>
                </TouchableOpacity>
            </View>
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
    resetButton: {
        paddingHorizontal: SIZES.sm,
        paddingVertical: SIZES.xs,
    },
    resetText: {
        fontSize: SIZES.body,
        color: COLORS.primary,
        fontWeight: '600',
    },
    scrollView: {
        flex: 1,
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
    input: {
        backgroundColor: COLORS.background,
        borderRadius: SIZES.radiusMd,
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.sm + 2,
        fontSize: SIZES.body,
        color: COLORS.black,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    budgetRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: SIZES.xs,
    },
    budgetInput: {
        flex: 1,
    },
    budgetLabel: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        marginBottom: SIZES.xs - 2,
    },
    budgetField: {
        backgroundColor: COLORS.background,
        borderRadius: SIZES.radiusMd,
        paddingHorizontal: SIZES.sm,
        paddingVertical: SIZES.sm,
        fontSize: SIZES.body,
        color: COLORS.black,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    budgetSeparator: {
        fontSize: SIZES.h4,
        color: COLORS.gray,
        marginHorizontal: SIZES.sm,
    },
    budgetHint: {
        fontSize: SIZES.bodySmall,
        color: COLORS.gray,
        marginTop: SIZES.xs,
    },
    genderOptions: {
        flexDirection: 'row',
        gap: SIZES.sm,
    },
    genderOption: {
        flex: 1,
        paddingVertical: SIZES.sm + 2,
        borderRadius: SIZES.radiusMd,
        backgroundColor: COLORS.background,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
        alignItems: 'center',
    },
    genderOptionSelected: {
        backgroundColor: COLORS.primaryLight + '30',
        borderColor: COLORS.primary,
    },
    genderText: {
        fontSize: SIZES.body,
        color: COLORS.gray,
        fontWeight: '600',
    },
    genderTextSelected: {
        color: COLORS.primary,
    },
    toggleFilter: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: SIZES.sm,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    toggleLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    toggleIcon: {
        fontSize: 24,
        marginRight: SIZES.sm,
    },
    toggleLabel: {
        fontSize: SIZES.body,
        color: COLORS.black,
    },
    bottomPadding: {
        height: SIZES.xxl,
    },
    footer: {
        paddingHorizontal: SIZES.md,
        paddingVertical: SIZES.md,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.lightGray,
    },
    applyButton: {
        backgroundColor: COLORS.primary,
        borderRadius: SIZES.radiusFull,
        paddingVertical: SIZES.md + 2,
        alignItems: 'center',
        ...SHADOWS.medium,
    },
    applyButtonText: {
        color: COLORS.white,
        fontSize: SIZES.h4,
        fontWeight: 'bold',
    },
});

export default FiltersScreen;
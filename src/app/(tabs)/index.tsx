import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    router.push({
      pathname: '/category/[id]',
      params: { id: category.id },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled">
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.brandRow}>
            <View style={styles.brandText}>
              <Text style={styles.appName}>CampusStore</Text>
              <Text style={styles.tagline}>Ready for your next class</Text>
            </View>

            <View style={styles.logoBadge}>
              <Text style={styles.logoEmoji}>🎒</Text>
            </View>
          </View>

          <View style={styles.locationRow}>
            <Text style={styles.locationIcon}>📍</Text>
            <View style={styles.locationText}>
              <Text style={styles.locationLabel}>Your campus</Text>
              <Text style={styles.locationName}>Main Campus, Hostel Block B</Text>
            </View>
          </View>
        </View>

        {/* SEARCH */}
        <View style={styles.searchSection}>
          <View style={styles.searchBox}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, snacks..."
              placeholderTextColor="#5F6F68"
              value={searchQuery}
              onChangeText={setSearchQuery}
              accessibilityLabel="Search campus essentials"
              autoCorrect={false}
              returnKeyType="search"
            />

            {searchQuery.length > 0 && (
              <Pressable
                style={styles.clearButton}
                onPress={clearSearch}
                accessibilityRole="button"
                accessibilityLabel="Clear search">
                <Text style={styles.clearText}>✕</Text>
              </Pressable>
            )}
          </View>

          {searchQuery.trim().length > 0 && (
            <Text style={styles.searchPreview}>Searching for: {searchQuery.trim()}</Text>
          )}
        </View>

        {/* CATEGORY SECTION */}
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            From exam-week stationery to late-night snacks, browse everything
            you need for class, study sessions and your hostel room.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryCell}>
                <CategoryCard category={category} onPress={handleCategoryPress} />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // SCREEN
  safeArea: {
    flex: 1,
    backgroundColor: '#BFE5D0',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 32,
  },

  // HEADER
  header: {
    backgroundColor: '#BFE5D0',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  brandRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandText: {
    flex: 1,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#123D2B',
  },
  tagline: {
    fontSize: 16,
    color: '#23513D',
    marginTop: 4,
  },
  logoBadge: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
  logoEmoji: {
    fontSize: 26,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  locationIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  locationText: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 13,
    color: '#23513D',
  },
  locationName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#123D2B',
    marginTop: 2,
  },

  // SEARCH
  searchSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 52,
    borderWidth: 1,
    borderColor: '#7C9A8B',
    borderRadius: 14,
    backgroundColor: '#F4F8F6',
    paddingLeft: 16,
  },
  searchInput: {
    flex: 1,
    minHeight: 50,
    paddingRight: 8,
    fontSize: 16,
    color: '#123D2B',
  },
  clearButton: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clearText: {
    fontSize: 16,
    color: '#465A50',
  },
  searchPreview: {
    fontSize: 14,
    color: '#465A50',
    marginTop: 10,
  },

  // CATEGORY SECTION
  categorySection: {
    paddingHorizontal: 20,
    paddingTop: 28,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#123D2B',
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#465A50',
    marginTop: 8,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    marginTop: 20,
  },
  categoryCell: {
    width: '48%',
  },
});

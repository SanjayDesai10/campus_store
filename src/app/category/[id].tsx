import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { categories } from '@/data/categories';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <View style={styles.content}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.message}>Products coming next</Text>
        </View>
      ) : (
        <View style={styles.content}>
          <Text style={styles.title}>Category not found</Text>
          <Text style={styles.message}>
            We could not find this category. Go back and choose another one.
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#123D2B',
    textAlign: 'center',
  },
  message: {
    fontSize: 16,
    lineHeight: 23,
    color: '#465A50',
    textAlign: 'center',
    marginTop: 8,
  },
});

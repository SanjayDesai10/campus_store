import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products, type Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  const handleAdd = (product: Product) => {
    Alert.alert(product.name, `Cart is coming soon for ${product.name}.`);
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />

      {category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.productCell}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.heading}>{category.name}</Text>
              <Text style={styles.count}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'product' : 'products'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No products here yet</Text>
              <Text style={styles.message}>
                {category.name} has no products right now. Please check back later.
              </Text>
            </View>
          }
        />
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
  listContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 24,
  },
  listHeader: {
    marginBottom: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#123D2B',
  },
  count: {
    fontSize: 15,
    color: '#465A50',
    marginTop: 4,
  },
  productRow: {
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  productCell: {
    width: '48%',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    paddingHorizontal: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#123D2B',
    textAlign: 'center',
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

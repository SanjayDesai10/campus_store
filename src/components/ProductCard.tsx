import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import type { Product } from '@/data/products';

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />

      <View style={styles.details}>
        <Text style={styles.name} numberOfLines={2}>
          {product.name}
        </Text>
        <Text style={styles.quantity}>{product.quantity}</Text>

        <View style={styles.bottomRow}>
          <Text style={styles.price}>₹{product.price}</Text>
          <Pressable
            style={styles.addButton}
            onPress={() => onAdd(product)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}>
            <Text style={styles.addText}>ADD</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D5E5DC',
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: '#DCEBE3',
  },
  details: {
    flex: 1,
    padding: 12,
  },
  name: {
    minHeight: 40,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#123D2B',
  },
  quantity: {
    fontSize: 13,
    color: '#465A50',
    marginTop: 4,
  },
  bottomRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#123D2B',
  },
  addButton: {
    minHeight: 44,
    justifyContent: 'center',
    borderRadius: 12,
    backgroundColor: '#1F6B4A',
    paddingHorizontal: 14,
  },
  addText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

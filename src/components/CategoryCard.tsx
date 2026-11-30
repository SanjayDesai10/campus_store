import { Image, Pressable, StyleSheet, Text } from 'react-native';

import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      style={styles.card}
      onPress={() => onPress(category)}
      accessibilityRole="button"
      accessibilityLabel={`Browse ${category.name}`}>
      <Image source={{ uri: category.image }} style={styles.image} resizeMode="cover" />
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#F4F8F6',
    borderWidth: 1,
    borderColor: '#D5E5DC',
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 110,
    backgroundColor: '#DCEBE3',
  },
  name: {
    fontSize: 15,
    fontWeight: '600',
    color: '#123D2B',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
});

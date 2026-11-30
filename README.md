# CampusStore

A mobile app for browsing campus essentials: stationery, snacks, study gear, bottles and room essentials. Built with Expo, Expo Router and TypeScript.

## Run the app

```bash
npm install
npx expo start
```

Open it in an Android emulator, iOS simulator or Expo Go.

## Milestones

### Assignment 1: Home shell

- Header with app name, tagline and campus location, laid out with `flexDirection: 'row'`
- Search `TextInput` with a placeholder (uncontrolled in this milestone)
- `ScrollView` with the "Shop by Category" title and intro text
- `SafeAreaView` for notches and status bars
- All styles in `StyleSheet.create`

Main file: `src/app/(tabs)/index.tsx` (moved from `src/app/index.tsx` in Assignment 3)

### Assignment 2: Search and category grid

- Controlled search with `useState`, a clear button and a "Searching for: ..." preview (no filtering yet)
- Typed category data in `src/data/categories.ts`
- Reusable `CategoryCard` with typed props and an `onPress` callback
- Two-column grid built with `categories.map` and `flexWrap`
- Tapping a category shows an alert with its name (replaced by navigation in Assignment 3)

### Assignment 3: Category navigation

- Root `Stack` in `src/app/_layout.tsx`, with the Home and Explore tabs in `src/app/(tabs)`
- One dynamic screen, `src/app/category/[id].tsx`, for every category
- Home opens it with `router.push` and passes the category id
- The screen finds the category by id and sets the header title
- An unknown id such as `/category/999` shows "Category not found"

### Assignment 4: Products

- Typed product data in `src/data/products.ts`: 15 products, 2 or 3 in each category
- `product.categoryId` links each product to a `category.id`
- Reusable `ProductCard` with typed props and an `onAdd` callback
- The category screen uses `filter` to show only its own products
- ADD shows an alert with the product name (there is no cart)

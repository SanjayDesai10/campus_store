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

Main file: `src/app/index.tsx`

### Assignment 2: Search and category grid

- Controlled search with `useState`, a clear button and a "Searching for: ..." preview (no filtering yet)
- Typed category data in `src/data/categories.ts`
- Reusable `CategoryCard` with typed props and an `onPress` callback
- Two-column grid built with `categories.map` and `flexWrap`
- Tapping a category shows an alert with its name

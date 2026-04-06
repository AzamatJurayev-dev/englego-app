# Englego

Englego is a fully offline English learning mobile app for young Uzbek-speaking children. The interface is in Uzbek, while the educational content focuses on beginner English vocabulary taught through short lessons, visual flashcards, and mini-games.

## Setup

The project was initialized from the React Native Reusables CLI:

```bash
npx @react-native-reusables/cli@latest init
```

Run the app locally:

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run android
npm run ios
npm run web
npm run typecheck
```

## Stack

- React Native with Expo Router
- TypeScript
- Zustand for app state orchestration
- AsyncStorage for lightweight local flags and settings
- SQLite via `expo-sqlite` for progress, sessions, rewards, and dashboard stats

## MVP Features

- Uzbek-first child-friendly navigation and copy
- Splash and onboarding flow
- Home, category list, lesson details, learn mode
- Config-driven mini-games:
  - `multiple_choice`
  - `match_pairs`
  - `word_builder`
- Local rewards: stars, coins, badges, unlocks
- Progress screen and parent dashboard
- Settings with beginner/help toggles and local reset

## Folder Structure

```text
app/                         Expo Router entry routes
src/
  app/
    providers/              Root providers
    theme/                  Tokens and navigation theme
  components/
    common/                 Shared visual helpers
    game/                   Reusable mini-game components
    ui/                     Design system primitives
  constants/                Uzbek UI copy constants
  data/
    assets-map/             Placeholder asset registry strategy
    json/                   Static offline learning content + configs
  database/
    repositories/           SQLite query layer
    seeds/                  Achievement seeds
    services/               DB initialization
  features/
    splash/
    onboarding/
    home/
    categories/
    lessons/
    learn/
    games/
    results/
    progress/
    parent-dashboard/
    settings/
  services/
    storage/                AsyncStorage helpers
  stores/                   Zustand app store
  types/                    Domain types
  utils/                    Content/game helpers
```

## Offline Data Model

Static content lives in [`src/data/json/content.ts`](/c:/Users/user/WebstormProjects/englego-app/src/data/json/content.ts) and [`src/data/json/game-configs.ts`](/c:/Users/user/WebstormProjects/englego-app/src/data/json/game-configs.ts).

Local persistent data is split into:

- AsyncStorage:
  - onboarding completion
  - sound/music settings
  - beginner/help mode
  - child profile name
- SQLite:
  - lesson progress
  - game sessions
  - total rewards and counters
  - achievements
  - parent dashboard aggregates

## Adding New Categories or Lessons

1. Add a category entry to [`src/data/json/content.ts`](/c:/Users/user/WebstormProjects/englego-app/src/data/json/content.ts).
2. Add one or more lessons with `categoryId`, `vocabularyIds`, and recommended game types.
3. Add vocabulary items for each lesson.
4. Add or reuse an asset key in [`src/data/assets-map/asset-registry.ts`](/c:/Users/user/WebstormProjects/englego-app/src/data/assets-map/asset-registry.ts).
5. The home, category, learn, and game flows will automatically pick up the new content.

## Swapping Placeholder Assets Later

Right now the app uses a local asset registry with generated placeholder illustration blocks. To replace them with real artwork later:

1. Put real files into `src/assets/images`, `src/assets/audio`, or `src/assets/icons`.
2. Update the asset registry to map each asset key to a real local `require(...)` or a richer metadata object.
3. Keep the same asset keys in lessons and vocabulary data so screens do not need rewrites.

## Notes

- The app is intentionally backend-free and offline-first.
- Audio buttons are wired for future local asset support, but the starter MVP currently uses placeholder audio states.
- The game engine is config-driven so new game types can be added by extending the renderer map and config list.

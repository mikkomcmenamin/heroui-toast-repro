# HeroUI Native Toast Bug Reproduction

Minimal reproduction for `cn is not a function` error when using `useToast` from heroui-native.

## Environment

- heroui-native: 1.0.0-beta.4
- tailwind-variants: ^3.1.0
- tailwind-merge: ^3.3.1
- tailwindcss: ^4.1.14
- uniwind: 1.0.4
- react-native: 0.81.5
- react-native-reanimated: ~4.1.0
- react-native-safe-area-context: 5.6.0
- react-native-screens: ~4.16.0
- react-native-svg: ^15.12.1
- react-native-worklets: ^0.5.1
- react-native-gesture-handler: ~2.28.0
- @gorhom/bottom-sheet: ^5
- expo: ~54.0.10

All peer dependencies match the versions specified in the HeroUI Native README.

## Setup

```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

Then press `i` for iOS simulator or `a` for Android emulator (requires Expo Go or dev client).

## Reproduce

1. Tap the "Show Toast" button
2. App crashes with error:

```
TypeError: cn(args) is not a function (it is 'absolute left-0 right-0 top-0')
```

## Root Cause

In `node_modules/heroui-native/lib/module/helpers/theme/utils/cn.js`:

```javascript
import { cn as twcn } from 'tailwind-variants';

export function cn(...args) {
  return twcn(args)({  // ❌ BUG: twcn(args) returns a STRING, not a function
    twMerge: true,
    twMergeConfig: {...}
  });
}
```

In `tailwind-variants` v3, the `cn()` function returns a **string** directly, not a function that accepts config options. 

The fix should use `cnMerge` instead:

```javascript
import { cnMerge } from 'tailwind-variants';

export function cn(...args) {
  return cnMerge({
    twMerge: true,
    twMergeConfig: {...}
  })(args);
}
```

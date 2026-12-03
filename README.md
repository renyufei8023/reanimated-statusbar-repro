# react-native-reanimated + statusBarStyle regression (Android API 30-34)

Minimal reproduction for: **react-native-reanimated 4.7.x/4.8.x forces `androidx.core` 1.18.0, which breaks
`statusBarStyle` from `@react-navigation/native-stack` on Android 11-14 (API 30-34).**

## What this app does

Two `native-stack` screens, no React Native `StatusBar` usage at all:

| Screen | Background | `statusBarStyle` | Expected icons |
|---|---|---|---|
| `Light` | white | `'dark'` | dark (visible on white) |
| `Dark` | black | `'light'` | light/white |

The bug is visible on the **Light** screen: the status bar icons stay white and disappear on the white background.

## Versions

- `react-native` 0.88.1 (Expo SDK 58, new architecture)
- `react-native-reanimated` 4.7.1 (4.7.0 / 4.8.0 declare the same `core-ktx:1.18.0`)
- `react-native-screens` 4.30.1 (pins `androidx.core:core-ktx:1.17.0`)
- `react-native-worklets` 0.13.1 (pins `androidx.core:core-ktx:1.17.0`)
- `@react-navigation/native-stack` 7.21.1
- Android 11-14 (reproduced on Android 13 / API 33, targetSdk 36)

## Run

```bash
npm install
npx expo run:android        # builds and installs on a connected device/emulator
```

Use an Android 11-14 (API 30-34) device or emulator. On API 35+ the bug is masked by
`WindowInsetsControllerCompat.Impl35`, which writes the modern appearance directly.

## Verify

```bash
./scripts/verify.sh com.repro.reanimatedstatusbar
```

Broken (androidx.core 1.18.0):

```
vsysui=LAYOUT_STABLE LIGHT_STATUS_BAR LIGHT_NAVIGATION_BAR
apr=LIGHT_NAVIGATION_BARS            # missing LIGHT_STATUS_BARS -> white icons
```

Confirm the resolved version:

```bash
cd android
./gradlew :app:dependencies --configuration debugRuntimeClasspath | grep 'androidx.core:core-ktx'
# expected in the broken setup: androidx.core:core-ktx:1.18.0
```

## Confirm the fix

The version is forced by react-native-reanimated's `android/build.gradle.kts`
(`androidx.core:core-ktx:1.18.0`; introduced in #9163). The app itself never asks for 1.18.0 —
react-native-screens and react-native-worklets both pin 1.17.0.

Temporarily force 1.17.0 after `npx expo prebuild --platform android`:

```groovy
// android/build.gradle
allprojects {
    configurations.all {
        resolutionStrategy {
            force 'androidx.core:core:1.17.0'
            force 'androidx.core:core-ktx:1.17.0'
        }
    }
}
```

Rebuild (`npx expo run:android`) and re-run `./scripts/verify.sh`:

```
apr=LIGHT_NAVIGATION_BARS LIGHT_STATUS_BARS    # dark icons, correct
```

## Why

react-native-screens applies the navigation `statusBarStyle` via:

```kotlin
// ScreenWindowTraits.setStyle()
val controller = WindowInsetsControllerCompat(window, decorView)
controller.isAppearanceLightStatusBars = style == "dark"
```

In androidx.core 1.18.0, `WindowInsetsControllerCompat.Impl30.setAppearanceLight(...)` only writes the
legacy `systemUiVisibility` flag when the compat is built from a `Window`, and no longer calls
`WindowInsetsController.setSystemBarsAppearance(...)`. On API 30-34 the modern appearance channel has
precedence, so `APPEARANCE_LIGHT_STATUS_BARS` is never applied.

## Related

- Reanimated issue: `<link-to-reanimated-issue>`
- Introduced dependency: software-mansion/react-native-reanimated#9163

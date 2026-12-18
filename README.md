# Live RTL switching in the iOS JavaScript stack

This standalone Expo SDK 57 app isolates a transition issue in `@react-navigation/stack` 7.12.4. The only application source file is [App.js](App.js). The labels stay in English so that changing text length cannot affect the comparison.

## Run on iOS

Use Node.js 22.17 or a compatible later version, Yarn Classic, Xcode and an installed iOS simulator. From the extracted project directory, run

```sh
yarn install --frozen-lockfile
yarn ios
```

Use an SDK 57 compatible Expo Go or Expo development client. The screenshots were taken in an existing Expo development client running this project's Metro bundle on an iPhone SE (3rd generation) simulator with iOS 18.6. No account, backend, device language change or other project is required.

## Compare

1. Leave the workaround disabled. Tap **Open settings** and **Choose language**.
2. Tap **Switch to RTL**, then **Return to settings**. Check both teal edges and the header after the animation finishes.
3. Tap **Choose language** again, **Switch to LTR**, then **Return to settings**.
4. Reload the app to start at Home in LTR. Tap **Enable workaround**, then repeat the same switches.

The workaround changes only the stack's `screenOptions`. The two card styles are defined outside the component so their references remain stable until direction changes.

## Screenshots

These show the Settings screen after the return animation completes. Both columns use the same build. The only change is the workaround toggle.

| Direction change | Default stack | With workaround |
| --- | --- | --- |
| LTR → RTL | ![Settings shifted right with its header missing](screenshots/ltr-to-rtl-before.png) | ![Full-width RTL settings with the back button on the right](screenshots/ltr-to-rtl-after.png) |
| RTL → LTR | ![Settings shifted left with its header missing](screenshots/rtl-to-ltr-before.png) | ![Full-width LTR settings with the back button on the left](screenshots/rtl-to-ltr-after.png) |


# TODO

## Publish the game on Google Play

**Origin.** MX-005: the game ships as a PWA first.

**Now.** Players install the PWA from Chrome on Android. The game is not in
any app store.

**Options.**
- TWA through Bubblewrap or PWABuilder. The package loads the game from the
  site. Needs `/.well-known/assetlinks.json` on the domain and a Google Play
  developer account.
- Capacitor. The package carries `dist/` and runs offline without the site.
  Needs the Android SDK and a Gradle build.

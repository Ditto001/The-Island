# The Island — Simulator Pemerintahan

Prototype game naratif berbahasa Indonesia: pimpin negara kepulauan dan seimbangkan dukungan publik, ekonomi, stabilitas, serta kas negara.

## Mainkan di browser

```bash
python3 -m http.server 8080 --directory www
```

Buka `http://localhost:8080`.

## Build APK Android

Workflow **Build Android APK** dapat dijalankan otomatis dari branch `feature/android-government-sim` atau manual melalui tab **Actions**. Setelah berhasil, unduh artifact **the-island-debug-apk**.

Build lokal memerlukan Node.js 20 dan Java 17:

```bash
npm install
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```

APK debug berada di `android/app/build/outputs/apk/debug/app-debug.apk`.

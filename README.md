# Arete – Appium Automation

End-to-end tests for **[Arete](https://github.com/StefanSlavov89/arete)**, an Android app (Expo / React Native) that counts the days of the year and shows a daily quote.

The tests drive the real app on an Android emulator through **Appium** and **WebdriverIO**, written in **TypeScript**.

![Appium](https://img.shields.io/badge/Appium-4-662D91?style=flat-square&logo=appium&logoColor=white)
![WebdriverIO](https://img.shields.io/badge/WebdriverIO-10-EA5906?style=flat-square&logo=webdriverio&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white)
![Android](https://img.shields.io/badge/Android-15_(API_35)-3DDC84?style=flat-square&logo=android&logoColor=white)

---

## What's covered

| Spec | Checks |
| :--- | :--- |
| `smoke.e2e.ts` | the app launches and the Today screen is shown |
| `today.e2e.ts` | day number, days left, yearly progress percent, year dots accessibility label, quote and author format |

Expected values are **calculated from the device date** instead of being hardcoded, so the tests pass on any day of the year (leap years and the last day of the year included).

## How it works

```
WebdriverIO test ──HTTP──▶ Appium server ──▶ UiAutomator2 driver ──adb──▶ Android emulator ──▶ Arete app
```

- **Locators:** React Native `testID`s, which Android exposes as `resource-id` (e.g. `id=today-day-number`). The `disableIdLocatorAutocompletion` setting stops UiAutomator2 from adding the package prefix.
- **Page objects:** one class per screen in `test/screens/`, exported as a ready-to-use instance.
- **Helpers:** `test/helpers/dates.ts` reads the device date (`mobile: getDeviceTime`) and computes the expected values independently of the app code.
- **Appium is started and stopped automatically** by `@wdio/appium-service`. The emulator is booted automatically if it isn't running (`appium:avd`).

## Project structure

```
├── wdio.conf.ts          # runner, capabilities, timeouts, Appium service
├── tsconfig.json
├── apps/arete.apk        # app under test (not committed, see below)
└── test/
    ├── screens/          # page objects: TodayScreen, TabBar
    ├── helpers/          # dates.ts
    └── specs/            # *.e2e.ts test files
```

## Prerequisites

- **Node.js** 22+ (developed on 26) and npm
- **Android Studio** with the Android SDK, Platform-Tools, Emulator and a JDK (Studio's bundled JBR works)
- Environment variables: `ANDROID_HOME` (the SDK folder) and `JAVA_HOME`, with `platform-tools` and `emulator` on `PATH`
- An emulator named **`Arete_API_35`** (Android 15 / API 35, Google APIs x86_64 image)
- Hardware acceleration enabled (on Windows: Windows Hypervisor Platform)

Check the driver setup with:

```bash
npx appium driver doctor uiautomator2
```

## Setup

```bash
git clone https://github.com/StefanSlavov89/arete-appium-automation.git
cd arete-appium-automation
npm install
```

Then put the app under test at **`apps/arete.apk`**. Build it from the [Arete repo](https://github.com/StefanSlavov89/arete) with EAS (`npm run build:android:preview`) and download the APK from the build page.

> Appium only reinstalls the APK if its `versionCode` is higher than the installed one.

## Running the tests

```bash
npm test                                                  # all specs
npx wdio run wdio.conf.ts --spec test/specs/today.e2e.ts  # one spec
npm run typecheck                                         # TypeScript only, no device needed
```

> Don't run the tests while an Appium Inspector session is open on the same emulator. One device allows one session.

The Appium server log is written to `logs/wdio-appium.log`.

## Roadmap

- [x] WebdriverIO + Appium setup, smoke test
- [x] testIDs in the app, page objects, Today screen tests
- [ ] My quotes screen tests (add, default author, remove)
- [ ] Settings screen tests
- [ ] Run the tests on every pull request with GitHub Actions

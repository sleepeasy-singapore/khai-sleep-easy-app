# Android Native Module `onRtPpg` Event Emission Walkthrough

Successfully updated [ViatomModule.kt](file:///C:/Users/Wei Lin/Documents/GitHub/khai-sleep-easy-app/packages/viatom-o2ring/android/src/main/java/expo/modules/viatom/ViatomModule.kt).

## Changes Made

### Android Native Module (`ViatomModule.kt`)
- **Emitting `"onRtPpg"` Event**: Added `emitter?.emit("onRtPpg", mapOf("ir" to samplesList, "ts" to ts))` alongside `onPpgPacket` in `ViatomModule.kt`. This populates `ppgBufferRef.current.ir` in `O2RingProvider.tsx`, enabling true multi-modal AM/BW/FM respiratory rate calculations on Android.

## Verification Results
- Verified with `analyze_file` (0 errors found).
- Android native module emits raw PPG buffer for respiratory rate processing.

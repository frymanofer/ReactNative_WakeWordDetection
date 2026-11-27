import { Platform } from 'react-native';

/**
 * DaVoice license for this example (wake word + speaker verification).
 * This demo license expires on 2026-12-31 at 22:00 UTC. For your own app, or a newer demo license, contact info@davoice.io.
 */
export const DAVOICE_LICENSE = 'DV2.eyJ2IjoyLCJraWQiOiJrMSIsImlkIjoiYmIwYzM5MGQ5NjQyIiwiY3VzdCI6IkRhVm9pY2UgZGVtbyBhcHAgUmVhY3ROYXRpdmVfV2FrZVdvcmREZXRlY3Rpb24vZXhhbXBsZV9sb2FkaW5nX3JlbW90ZV9tb2RlbCAoZXhhY3QgYXBwIGlkcyBvbmx5KSIsImlhdCI6MTc5NTcxMTA3NTY3MSwiZXhwIjoxODMwMjk3NjAwMDAwLCJwcm9kIjpbIioiXSwicGxhdCI6WyJhbmRyb2lkIiwiaW9zIl0sImFwcHMiOnsiYW5kcm9pZCI6WyJpby5kYXZvaWNlLndha2V3b3JkLnJlbW90ZW1vZGVsIl0sImlvcyI6WyJpby5kYXZvaWNlLndha2V3b3JkLnJlbW90ZW1vZGVsIiwiaW8uZGF2b2ljZS53YWtld29yZC5yZW1vdGVtb2RlbC5yZWxlYXNlIl19LCJtb2RlbHMiOlsidHRzLyoiLCJ3dy8qIl19.e6ZPPhiql2XJRupxpz9OietG1wBi2vsB6W7xkOa9m_FGdqbCC_v8QxLQ33kXWdfCkFfUbPHi2rUmNByG4GFrDQ';

/** The wake word model bundled with the app (android/app/src/main/assets and the iOS app bundle). */
export const WAKEWORD_MODEL = 'hey_coach_model_28_22012026b.dm';
/** The phrase the bundled model listens for. */
export const WAKEWORD_PHRASE = 'Hey Coach';
/** Detection threshold (0..1): higher = fewer false wake-ups. */
export const WAKEWORD_THRESHOLD = 0.999;
/** Consecutive positive frames needed for one detection. */
export const WAKEWORD_BUFFER_COUNT = 3;
/** Minimum time between two detections. */
export const WAKEWORD_MS_BETWEEN_CALLBACKS = 1000;

/** The speaker verification model bundled with the app. */
export const SV_MODEL = 'sv.dm';
/** Speaker verification decision threshold (score of the enrolled voice). */
export const SV_DECISION_THRESHOLD = Platform.OS === 'android' ? 0.34 : 0.35;
/** How many voice samples the enrollment collects. */
export const SV_ENROLLMENT_SAMPLES = 5;
/** Where the enrolled voice profile is saved (inside the app's documents folder). */
export const SV_PROFILE_FILE = 'sv_enrollment.json';

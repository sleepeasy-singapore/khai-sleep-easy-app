import { router } from "expo-router";

let isNavigating = false;

/**
 * Throttled/debounced navigation helper to prevent rapid double-taps
 * from pushing duplicate screens onto the Expo Router stack.
 */
export const safeNavigate = (action: () => void, timeoutMs = 600) => {
  if (isNavigating) return;
  isNavigating = true;
  try {
    action();
  } finally {
    setTimeout(() => {
      isNavigating = false;
    }, timeoutMs);
  }
};

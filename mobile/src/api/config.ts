import { Platform } from "react-native";
import Constants from "expo-constants";

export function getApiBaseUrl(): string {
  const envUrl = process.env.EXPO_PUBLIC_API_URL;
  if (envUrl && envUrl.trim().length > 0) return envUrl.trim();

  const extra = Constants.expoConfig?.extra as any;

  if (Platform.OS === "android") {
    return extra?.defaultApiUrlAndroidEmulator ?? "http://10.0.2.2:4000";
  }

  return extra?.defaultApiUrlIosSimulator ?? "http://localhost:4000";
}

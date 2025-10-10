import { Stack } from "expo-router";
import CO2Scanner from "./CO2Scanner";
// Tabs screen stack
export default function Layout() {
  return (
    <Stack>
      {/* Top Tabs group */}
      <Stack.Screen name="(tabs)" options={{ title: "Sustainify" }} />

      {/* Hidden screen, navigated-only */}
      <Stack.Screen name="goals" options={{ title: "View Goals" }} />

      <Stack.Screen name="CO2Scanner"  />
    </Stack>

  );
}
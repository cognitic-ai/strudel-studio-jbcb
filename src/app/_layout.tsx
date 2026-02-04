import { ThemeProvider } from "@/components/theme-provider";
import Stack from "expo-router/stack";

export default function Layout() {
  return (
    <ThemeProvider>
      <Stack
        screenOptions={
          process.env.EXPO_OS === "ios"
            ? {
                headerTransparent: true,
                headerBlurEffect: "systemChromeMaterial",
                headerShadowVisible: false,
                headerLargeTitleShadowVisible: false,
                headerLargeStyle: {
                  backgroundColor: "transparent",
                },
              }
            : {}
        }
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Music Maker",
            headerLargeTitle: true,
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}

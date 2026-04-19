import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import Toast, { BaseToast, ErrorToast } from "react-native-toast-message";

import { useColorScheme } from "@/hooks/use-color-scheme";

export const unstable_settings = {
  anchor: "(tabs)",
};

const toastConfig = {
  success: (props: any) => (
    <BaseToast
      {...props}
      style={{
        borderLeftColor: "#22C55E",
        borderLeftWidth: 6,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        minHeight: 70,
        marginHorizontal: 12,
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
      }}
      text2Style={{
        fontSize: 14,
        color: "#6B7280",
      }}
    />
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{
        borderLeftColor: "#EF4444",
        borderLeftWidth: 6,
        borderRadius: 14,
        backgroundColor: "#FFFFFF",
        minHeight: 70,
        marginHorizontal: 12,
      }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{
        fontSize: 16,
        fontWeight: "700",
        color: "#111827",
      }}
      text2Style={{
        fontSize: 14,
        color: "#6B7280",
      }}
    />
  ),
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="crear" options={{ title: "Crear producto" }} />
          <Stack.Screen name="editar" options={{ title: "Editar producto" }} />
          <Stack.Screen name="detalle" options={{ title: "Detalle del producto" }} />
          <Stack.Screen name="modal" options={{ presentation: "modal", title: "Modal" }} />
        </Stack>

        <StatusBar style="auto" />
        <Toast config={toastConfig} />
      </>
    </ThemeProvider>
  );
}
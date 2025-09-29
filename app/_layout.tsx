import { DarkTheme, DefaultTheme, ThemeProvider } from "@react-navigation/native";
import { createDrawerNavigator, DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { useFonts } from "expo-font";
import { StatusBar } from "expo-status-bar";
import { useColorScheme } from "@/hooks/useColorScheme";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { View, StyleSheet, Platform, NativeModules } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

// ✅ Import icons
import { Home as HomeIcon, LayoutDashboard, CheckSquare, ClipboardList, Calendar, UserCog } from "lucide-react-native";

import TabsLayout from "./(tabs)/_layout";
import Admin from "./Admin";
import Home from "./(tabs)/Home";
import Task from "./Task";
import TaskForm from "./Task-task";
import AddAppointment from "./Task-appointment";
import SmartPlanner from "./Calendar";
import React from "react";
import { JSX } from "react/jsx-runtime";

const Drawer = createDrawerNavigator();

function getDeviceLocale() {
  let locale =
    Platform.OS === "ios"
      ? NativeModules.SettingsManager.settings.AppleLocale ||
        (NativeModules.SettingsManager.settings.AppleLanguages &&
          NativeModules.SettingsManager.settings.AppleLanguages[0])
      : NativeModules.I18nManager.localeIdentifier;

  return locale ? locale.replace("_", "-") : "en-US";
}

// ✅ Icon map for routes
const drawerIcons: Record<string, JSX.Element> = {
  Home: <HomeIcon size={20} color="#fff" />,
  "(Dashboard)": <LayoutDashboard size={20} color="#fff" />,
  "(Task)": <CheckSquare size={20} color="#fff" />,
  "(Task-task)": <ClipboardList size={20} color="#fff" />,
  "(AddAppointment)": <ClipboardList size={20} color="#fff" />,
  Calendar: <Calendar size={20} color="#fff" />,
  Admin: <UserCog size={20} color="#fff" />,
};

// ✅ Custom Drawer Content
function CustomDrawerContent(props: any) {
  const { state, descriptors, navigation } = props;

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ padding: 10 }}>
      {state.routes.map((route: any, index: number) => {
        const focused = index === state.index;
        const { drawerLabel } = descriptors[route.key].options;

        return (
          <View key={route.key} style={styles.drawerCard}>
            <DrawerItem
              label={drawerLabel ?? route.name}
              focused={focused}
              onPress={() => navigation.navigate(route.name)}
              labelStyle={{
                color: focused ? "#13f338ff" : "#fff",
                fontWeight: "600",
                marginLeft: -10,
              }}
              icon={() =>
                React.cloneElement(drawerIcons[route.name] ?? <HomeIcon size={20} color="#fff" />, {
                  color: focused ? "#13f338ff" : "#fff",
                })
              }
            />
          </View>
        );
      })}
    </DrawerContentScrollView>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  const deviceLocale = getDeviceLocale();
  console.log("📱 Device Locale:", deviceLocale);

  if (!loaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
          {/* 🔹 Gradient Background */}
          <LinearGradient
            colors={["#0A0F2C", "#1A2B50", "#37bfd1"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFillObject}
          />

          {/* 🔹 Drawer Navigator */}
          <View style={{ flex: 1 }}>
            <Drawer.Navigator
              drawerContent={(props) => <CustomDrawerContent {...props} />}
              screenOptions={{
                headerShown: false,
                drawerStyle: {
                  backgroundColor: "#19274F",
                  width: 240,
                  marginTop: 0,
                  marginBottom: 350,
                  borderRadius: 20,
                },
                drawerActiveTintColor: "#13f338ff",
                drawerInactiveTintColor: "#ffffff",
              }}
            >
              <Drawer.Screen name="Home" component={Home} options={{ drawerLabel: "Home" }} />
              <Drawer.Screen name="(Dashboard)" component={TabsLayout} options={{ drawerLabel: "Dashboard" }} />
              <Drawer.Screen name="(Task)" component={Task} options={{ drawerLabel: "Task" }} />
              <Drawer.Screen name="(Task-task)" component={TaskForm} options={{ drawerLabel: "TaskForm" }} />
              <Drawer.Screen name="(AddAppointment)" component={AddAppointment} options={{ drawerLabel: "AddAppointment" }} />
              <Drawer.Screen name="Calendar" component={SmartPlanner} options={{ drawerLabel: "Calendar" }} />
              <Drawer.Screen name="Admin" component={Admin} options={{ drawerLabel: "Admin" }} />
            </Drawer.Navigator>
          </View>
        </SafeAreaView>
        <StatusBar style="light" />
      </ThemeProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "transparent",
  },
  drawerCard: {
    backgroundColor: "#243763",
    borderRadius: 10,
    marginBottom: 12,
    overflow: "hidden",

    // iOS shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 3.5,

    // Android shadow
    elevation: 5,
  },
});

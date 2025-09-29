import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, FontAwesome5 } from "@expo/vector-icons";
import { View, Image, TouchableOpacity } from "react-native";
import Home from "../index"; // your home page
import Downloads from "./Downloads";
import Apply from "./Apply";
import Receipts from "./Receipts";
import AboutScreen from "../About";

const Tab = createBottomTabNavigator();

function CustomHeader() {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#0A0F2C",
        paddingHorizontal: 10,
        paddingVertical: 8,
      }}
    >
      {/* Three dots on the left
      <TouchableOpacity>
        <Ionicons name="ellipsis-vertical" size={22} color="#fff" />
      </TouchableOpacity> */}

      {/* Logo next to it */}
      {/* <Image
        source={require("../../logo.png")} // 👈 update this path to your logo
        style={{ width: 40, height: 40, marginLeft: 10 }}
        resizeMode="contain"
      /> */}
    </View>
  );
}

export default function TabsLayout() {
  return (
    <Tab.Navigator
      screenOptions={{
        header: () => <CustomHeader />, // 👈 replace default header
        tabBarActiveTintColor: "#007AFF",
        tabBarStyle: { backgroundColor: "#0A0F2C" },
        headerStyle: { backgroundColor: "#0A0F2C" },
        headerTintColor: "#fff",
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Downloads"
        component={Downloads}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="download-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Apply"
        component={Apply}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="document-text-outline" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Receipts"
        component={Receipts}
        options={{
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="receipt" size={size} color={color} />
          ),
        }}
      />
     <Tab.Screen
  name="About"
  component={AboutScreen}
  options={{ headerShown: false,
    tabBarIcon: ({ color, size }) => (
      <FontAwesome5 name="address-card" size={size} color={color} />
    ),
  }}
/>

    </Tab.Navigator>
  );
}

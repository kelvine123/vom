import { FontAwesome5, Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import { DrawerActions, useNavigation } from "@react-navigation/native";
import { Stack } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient"; // ✅ add gradient support

export default function Home() {
  const navigation = useNavigation();

  const [amount, setAmount] = useState("");
  const [converted, setConverted] = useState("-");
  const [buyRate, setBuyRate] = useState("-");
  const [sellRate, setSellRate] = useState("-");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("KES");

  const convertCurrency = () => {
    const rate = 129.2; // Example static rate
    const numAmount = parseFloat(amount) || 0;
    setBuyRate(rate.toString());
    setSellRate((rate - 2).toString());
    setConverted((numAmount * rate).toFixed(2));
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Top Bar */}
      <View style={styles.topBar}>
        <View style={styles.leftSection}>
          {/* Hamburger Menu to open Drawer */}
          <TouchableOpacity
            onPress={() => navigation.dispatch(DrawerActions.openDrawer())}
          >
            <Ionicons name="menu" size={26} color="#fff" />
          </TouchableOpacity>

          {/* Logo */}
          <Image
            source={require("../assets/images/fhlogo.jpg")}
            style={styles.logo}
          />
        </View>
      </View>

      {/* Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Title + Subtitle */}
        
        <View style={styles.titleWrapper}>
          <Text style={styles.headerTitle}>fh260</Text>
          <Text style={styles.headerSubtitle}>
            This portal will help you Request, Upload and Reconcile funds being
            sent to you.
          </Text>
        </View>

        {/* Fund Request */}
        <View style={styles.card}>
          <LinearGradient
            colors={["#4e54c8", "#8f94fb"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardBackground}
          >
            <Text style={styles.cardTitle}>Fund Request Platform</Text>
            <Text style={styles.text}>Apply for funds using the button below.</Text>
            <TouchableOpacity
              style={styles.button}
              onPress={() => navigation.navigate("Apply" as never)}
            >
              <Text style={styles.buttonText}>Request Funds</Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* Expense Account */}
        <View style={styles.card}>
          <LinearGradient
            colors={["#43cea2", "#185a9d"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardBackground}
          >
            <Text style={styles.cardTitle}>Expense Account</Text>
            <Text style={styles.text}>
              This helps show you how much money flows on your account.
            </Text>
          </LinearGradient>
        </View>

        {/* Forex Calculator */}
        <View style={styles.card}>
          <LinearGradient
            colors={["#233ba8ff", "#627ae7ff"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.cardBackground}
          >
            <Text style={styles.cardTitle}>Forex Calculator</Text>

            <Text style={styles.label}>From Currency:</Text>
            <Picker
              selectedValue={fromCurrency}
              onValueChange={(val: string) => setFromCurrency(val)}
              style={styles.picker}
            >
              <Picker.Item label="USD - US Dollar" value="USD" />
              <Picker.Item label="EUR - Euro" value="EUR" />
              <Picker.Item label="GBP - British Pound" value="GBP" />
              <Picker.Item label="KES - Kenyan Shilling" value="KES" />
            </Picker>

            <Text style={styles.label}>To Currency:</Text>
            <Picker
              selectedValue={toCurrency}
              onValueChange={(val: string) => setToCurrency(val)}
              style={styles.picker}
            >
              <Picker.Item label="USD - US Dollar" value="USD" />
              <Picker.Item label="EUR - Euro" value="EUR" />
              <Picker.Item label="GBP - British Pound" value="GBP" />
              <Picker.Item label="KES - Kenyan Shilling" value="KES" />
            </Picker>

            <TextInput
              style={styles.input}
              placeholder="Enter amount"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
            />

            <TouchableOpacity style={styles.button} onPress={convertCurrency}>
              <Text style={styles.buttonText}>Convert</Text>
            </TouchableOpacity>

            <Text style={styles.text}>Buy Rate: {buyRate}</Text>
            <Text style={styles.text}>Sell Rate: {sellRate}</Text>
            <Text style={styles.text}>Converted: {converted}</Text>
          </LinearGradient>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa" },
  scroll: { padding: 15, alignItems: "center" },

  /* TOP BAR */
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#0A0F2C",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  leftSection: { flexDirection: "row", alignItems: "center" },
  logo: { width: 70, height: 30, resizeMode: "contain", marginLeft: 10 },

  /* MAIN CONTENT */
  titleWrapper: { alignItems: "center", marginBottom: 15 },
  headerTitle: { fontSize: 20, fontWeight: "bold", color: "#0A0F2C" },
  headerSubtitle: {
    fontSize: 13,
    textAlign: "center",
    color: "#555",
    marginTop: 5,
    paddingHorizontal: 10,
  },

  /* CARDS */
  card: {
    borderRadius: 12,
    marginBottom: 15,
    width: "90%",
    overflow: "hidden", // keeps gradient inside
    elevation: 5, // shadow on Android
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
  },
  cardBackground: {
    padding: 15,
    borderRadius: 12,
  },
  cardTitle: { fontSize: 17, fontWeight: "bold", marginBottom: 6, color: "#fff" },
  text: { fontSize: 14, color: "#f0f0f0", marginBottom: 6 },

  /* BUTTONS */
  button: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "bold" },

  /* PICKER + INPUT */
  label: { marginTop: 10, fontWeight: "bold", color: "#fff" },
  picker: {
    backgroundColor: "rgba(255,255,255,0.2)",
    marginVertical: 5,
    borderRadius: 6,
    color: "#fff",
  },
  input: {
    borderWidth: 1,
    borderColor: "#fff",
    padding: 8,
    borderRadius: 6,
    marginVertical: 10,
    backgroundColor: "rgba(255,255,255,0.2)",
    color: "#fff",
  },
});

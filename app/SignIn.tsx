// screens/SignInScreen.tsx
import { Picker } from "@react-native-picker/picker";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function SignInScreen() {
  const [selectedUser, setSelectedUser] = useState("");
  const [pin, setPin] = useState("");

  // Dummy stored users (replace later with backend or AsyncStorage)
  const storedUsers: Record<string, { pin: string }> = {
    Test: { pin: "1234" },
  };

  const handleSignIn = () => {
    if (storedUsers[selectedUser] && storedUsers[selectedUser].pin === pin) {
      Alert.alert("✅ Success", "You are signed in!");
    } else {
      Alert.alert("❌ Error", "Invalid username or PIN.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <Text style={styles.label}>User Name:</Text>
      <Picker
        selectedValue={selectedUser}
        onValueChange={(itemValue) => setSelectedUser(itemValue)}
        style={styles.input}
      >
        <Picker.Item label="Select your name" value="" />
        <Picker.Item label="Test" value="Test" />
      </Picker>

      <Text style={styles.label}>4-Digit PIN:</Text>
      <TextInput
        style={styles.input}
        secureTextEntry
        keyboardType="numeric"
        maxLength={4}
        value={pin}
        onChangeText={setPin}
      />

      <TouchableOpacity style={styles.button} onPress={handleSignIn}>
        <Text style={styles.buttonText}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    marginBottom: 15,
  },
  button: {
    backgroundColor: "#007bff",
    padding: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});

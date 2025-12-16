import { useRouter } from "expo-router"; // Correct way to use router
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SignupScreen() {
  const router = useRouter(); // initialize router
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const createAccount = () => {
    if (!name || !email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }
    // Here you could add API call to save user
    router.push("/student/index"); // Navigate to student home after signup
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Student Signup</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        onChangeText={setName}
        value={name}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        onChangeText={setEmail}
        value={email}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />

      <TouchableOpacity style={styles.btn} onPress={createAccount}>
        <Text style={styles.btnText}>Create Account</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/student/login")}>
        <Text style={styles.link}>Already have an account? Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 20 },
  title: { fontSize: 32, fontWeight: "bold", textAlign: "center", marginBottom: 20 },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    marginVertical: 10,
    borderRadius: 8,
  },
  btn: {
    backgroundColor: "#0066ff",
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  btnText: { color: "#fff", fontSize: 18, textAlign: "center" },
  link: { marginTop: 15, color: "#0066ff", textAlign: "center" },
});

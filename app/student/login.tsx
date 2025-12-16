import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginStudent = () => {
    if (email === "student@studyhub.com" && password === "12345") {
      router.push("/student/index");
    } else {
      Alert.alert("Invalid Login", "Please check your email and password");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/images/student.png")}
        style={styles.avatar}
      />
      <Text style={styles.title}>Student Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#c4f3e5"
        onChangeText={setEmail}
        value={email}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#c4f3e5"
        secureTextEntry
        onChangeText={setPassword}
        value={password}
      />

      <TouchableOpacity style={styles.btn} onPress={loginStudent}>
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/student/signup")}>
        <Text style={styles.link}>Don't have an account? Sign Up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "center", 
    padding: 20, 
    backgroundColor: "#0f2f2f" // blurgreen background
  },
  avatar: { 
    width: 120, 
    height: 120, 
    alignSelf: "center", 
    marginBottom: 20, 
    borderRadius: 60 
  },
  title: { 
    fontSize: 32, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginBottom: 20, 
    color: "#a0f0d1" 
  },
  input: { 
    backgroundColor: "#1e4f4f", 
    padding: 12, 
    marginVertical: 10, 
    borderRadius: 8, 
    color: "white"
  },
  btn: { 
    backgroundColor: "#3fae9f", 
    padding: 15, 
    borderRadius: 8, 
    marginTop: 10 
  },
  btnText: { 
    color: "white", 
    fontSize: 18, 
    textAlign: "center" 
  },
  link: { 
    marginTop: 15, 
    color: "#c4f3e5", 
    textAlign: "center" 
  },
});

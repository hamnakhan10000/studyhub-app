import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function TeacherLogin() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const loginTeacher = () => {
    if (email === "teacher@studyhub.com" && password === "12345") {
      router.push('/teacher/home');
    } else {
      Alert.alert("Invalid Login", "Check your email or password");
    }
  };

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/images/teacher.png')}
        style={styles.image}
      />

      <Text style={styles.title}>Teacher Login</Text>

      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Email"
          placeholderTextColor="#8b5e3c"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          placeholderTextColor="#8b5e3c"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.btn} onPress={loginTeacher}>
          <Text style={styles.btnText}>Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#FFA500', // bright orange background
    justifyContent: 'center', 
    alignItems: 'center', 
    padding: 20,
  },
  image: {
    width: 150,
    height: 150,
    resizeMode: "contain",
    marginBottom: 20,
    borderRadius: 20,
  },
  title: { 
    fontSize: 32, 
    fontWeight: 'bold', 
    color: '#fff', 
    textAlign: 'center', 
    marginBottom: 30,
  },
  form: {
    width: '100%',
  },
  input: { 
    width: '100%',
    backgroundColor: '#FFD580', // lighter orange for inputs
    padding: 14, 
    borderRadius: 10, 
    marginBottom: 20, 
    color: '#000', // text color inside input
    fontWeight: '600',
  },
  btn: { 
    width: '100%',
    backgroundColor: '#FF8C00', // darker orange button
    padding: 15, 
    borderRadius: 10, 
  },
  btnText: { 
    textAlign: 'center', 
    color: 'white', 
    fontSize: 20, 
    fontWeight: 'bold',
  },
});

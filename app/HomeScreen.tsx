import { useRouter } from 'expo-router';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function TeacherHome() {
  const router = useRouter();

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Teacher Dashboard</Text>

      {/* Create Quiz */}
      <TouchableOpacity 
        style={styles.squareButton} 
        onPress={() => router.push('/teacher/create-quiz')}
      >
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/3062/3062634.png' }}
          style={styles.icon}
        />
        <Text style={styles.btnText}>Create Quiz</Text>
      </TouchableOpacity>

      {/* Enroll Students */}
      <TouchableOpacity style={styles.squareButton}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/2893/2893054.png' }}
          style={styles.icon}
        />
        <Text style={styles.btnText}>Enroll Students</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ff66a3',
    justifyContent: 'center',
    alignItems: 'center'
  },
  title: {
    fontSize: 30,
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 40
  },
  squareButton: {
    width: 130,
    height: 130,
    backgroundColor: '#b30000',
    borderRadius: 0,       // PERFECT SQUARE BUTTON
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 25
  },
  icon: {
    width: 50,
    height: 50,
    marginBottom: 10
  },
  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold"
  }
});

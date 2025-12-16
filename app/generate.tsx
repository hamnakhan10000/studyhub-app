import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Grades() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Grading System</Text>

      <Text style={styles.grade}>90%+ → Grade A</Text>
      <Text style={styles.grade}>80%+ → Grade B</Text>
      <Text style={styles.grade}>70%+ → Grade C</Text>
      <Text style={styles.grade}>60%+ → Grade D</Text>
      <Text style={styles.grade}>Below 60% → Fail</Text>

      <Text style={styles.heading}>Sample Results</Text>
      <Text style={styles.grade}>Hamna - 92% → A ✅</Text>
      <Text style={styles.grade}>Ali - 75% → C</Text>
      <Text style={styles.grade}>Sara - 58% → Fail ❌</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffe6f0', padding: 20 },
  heading: { fontSize: 22, fontWeight: '700', color: '#d81b60', marginBottom: 15 },
  grade: { fontSize: 16, color: '#333', marginBottom: 6 }
});

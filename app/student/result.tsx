import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Result() {
  return (
    <View style={styles.container}>
      <Text>Quiz Result Screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});

import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function MathQuizList() {
  return (
    <View style={styles.container}>
      <Text>Math Quiz List</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center' },
});

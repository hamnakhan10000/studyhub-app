import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Quiz() {

  const answer = (correct) => {
    if (correct) {
      Alert.alert("Correct ✅", "You selected the right answer!");
    } else {
      Alert.alert("Wrong ❌", "Try again.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quiz Question</Text>

      <Text style={styles.question}>
        Which language is used in React Native?
      </Text>

      <TouchableOpacity 
        style={styles.option}
        onPress={() => answer(false)}>
        <Text style={styles.optionText}>Python</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.option}
        onPress={() => answer(true)}>
        <Text style={styles.optionText}>JavaScript</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.option}
        onPress={() => answer(false)}>
        <Text style={styles.optionText}>PHP</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: '#F0F8FF'
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  question: {
    fontSize: 20,
    marginBottom: 30,
    textAlign: 'center',
    fontWeight: '600'
  },
  option: {
    backgroundColor: '#87CEFA',
    padding: 18,
    borderRadius: 12,
    marginBottom: 15,
    width: '100%',
    alignSelf: 'center'
  },
  optionText: {
    fontSize: 18,
    fontWeight: '600'
  }
});


import { useState } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Students() {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Student Sign In</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
      />

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Enroll Now</Text>
      </TouchableOpacity>

      <Text style={{marginTop:20,color:'gray'}}>
        Already enrolled? Just take your quiz.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    padding:20,
    backgroundColor:'#fff0f6'
  },
  heading: {
    textAlign:'center',
    fontSize:24,
    fontWeight:'bold',
    marginBottom:30
  },
  input:{
    backgroundColor:'#fff',
    padding:15,
    borderRadius:10,
    marginBottom:15,
    borderColor:'#ddd',
    borderWidth:1
  },
  btn:{
    backgroundColor:'#2196f3',
    padding:15,
    borderRadius:10,
    alignItems:'center'
  },
  btnText:{
    color:'#fff',
    fontWeight:'bold'
  }
});

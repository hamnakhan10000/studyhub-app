import { View, Text, Button, Alert } from "react-native";
import axios from "axios";

const API = "http://192.168.137.1:5000"";

export default function App() {

  const register = async () => {
    await axios.post(`${API}/register`, {
      name: "Hamna",
      email: "hamna@gmail.com"
    });
    Alert.alert("Student Registered");
  };

  const getQuiz = async () => {
    const res = await axios.get(`${API}/quiz`);
    Alert.alert(JSON.stringify(res.data));
  };

  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <Text style={{ fontSize:20, marginBottom:20 }}>Study Hub</Text>
      <Button title="Register Student" onPress={register} />
      <Button title="Get Quizzes" onPress={getQuiz} />
    </View>
  );
}

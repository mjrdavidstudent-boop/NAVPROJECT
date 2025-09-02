import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, TextInput } from 'react-native';

export default function App({ navigation }) {
  return (
    <View style={styles.container}>

      <TextInput
        style={styles.input}
        placeholder='Username:' />
      <TextInput
        style={styles.input}
        placeholder='Password:' />

      <Button
        title="Login"
        onPress={() => navigation.navigate("Home")} />
      <StatusBar style="auto" />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  input:{
    width: '50%',
    height: 50,
    borderColor: '#999090ff',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 10,
    marginBottom: 20,
    backgroundColor: '#fff',
  }
});
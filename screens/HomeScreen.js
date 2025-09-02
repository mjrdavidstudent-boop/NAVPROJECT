import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Image } from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';

export default function App({ navigation }) {
  return (
    <View style={styles.container}>
      <ScrollView>
        <Image source={{ uri: 'https://www.alviera.ph/wp-content/uploads/2021/04/Pampanga-Capitol-1024x597.jpg' }}
          style={{ width: 300, height: 220, marginTop: 30, borderRadius: 10, }}
        />
        <Text style={styles.Text}>Welcome to Pampanga!</Text>
        <Button
          title="Back"
          onPress={() => navigation.navigate("Login")} />
        <StatusBar style="auto" />

        <Image source={{ uri: 'https://farm4.staticflickr.com/3775/11403633853_f78df543d3_b.jpg' }}
          style={{ width: 300, height: 220, marginTop: 30, borderRadius: 10, }}
        />
      </ScrollView>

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
  Text: {
    fontSize: 25,
    marginBottom: 40,
    fontWeight: 'bold',
    color: '#333'
  }
});
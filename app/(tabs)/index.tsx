import { useState } from "react";
import { Button, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Appbar } from 'react-native-paper';


export default function HomeScreen() {

  const [counter, setCounter] = useState(0)
  const MORE_ICON = Platform.OS === 'ios' ? 'dots-horizontal' : 'dots-vertical';

  return (
    <>

      <SafeAreaView style={{ flex: 1 }}>
        <Appbar.Header>
          <Appbar.Content title="Esto es un navbar" subtitle={'Subtitle'} />
          <Appbar.Action icon="magnify" onPress={() => { }} />
          <Appbar.Action icon={MORE_ICON} onPress={() => { }} />
        </Appbar.Header>
        <View style={Styles.container}>
          <Text style={Styles.titel}>Ejemplo</Text>

          <Button title="Presina aqui">

          </Button>

          <Pressable style={({ pressed }) => [
            Styles.buttonPressable,
            pressed && Styles.ButtonEjemplo]}


            onPress={() => { setCounter(counter + 1) }}
            onLongPress={() => { setCounter(0) }} delayLongPress={2000}>
            <Text style={{ color: "#ffffff" }}>
              {counter}
            </Text>
          </Pressable>

        </View>

      </SafeAreaView>
    </>
  );
}


const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  titel: {
    fontSize: 30,
    color: 'green'
  },

  buttonPressable: {
    backgroundColor: '#bbe6c1ff',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10
  },
  ButtonEjemplo: {
    backgroundColor: '#000000ff',
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10
  }

})


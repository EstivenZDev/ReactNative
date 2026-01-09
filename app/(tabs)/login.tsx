import { Button, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from 'expo-linear-gradient';
import { ImageBackground } from "react-native";



export default function Login() {
    return (
        <>
            <SafeAreaView style={{ flex: 1 }}>
                <ImageBackground
                    source={require("../../assets/images/background.png")}
                    style={{ flex: 1 }}>
                    <View style={Style.generalContainer} >
                        <View style={Style.formContaier}>

                            <Text style={Style.titleForm}>Iniciar Sesión</Text>
                            <View style={Style.inputContainer}>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Tucorreo@gmail.com"
                                        placeholderTextColor={"#A4A4A4"}

                                    ></TextInput>
                                </View>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Tu contraseña"
                                        placeholderTextColor={"#A4A4A4"}

                                    ></TextInput>
                                </View>
                                <View>
                                    <Pressable>
                                        <LinearGradient
                                            colors={['#501794', '#3E70A1']}
                                            start={{ x: 0, y: 0 }}
                                            end={{ x: 1, y: 0 }}
                                            style={{
                                                paddingVertical: 14,
                                                paddingHorizontal: 32,
                                                borderRadius: 12,
                                                alignItems: 'center',
                                            }}>
                                            <Text style={Style.textPresseable}>Ingresar</Text>
                                        </LinearGradient>
                                    </Pressable>
                                </View>
                            </View>
                        </View>
                    </View>
                </ImageBackground>

            </SafeAreaView>
        </>
    )
}


const Style = StyleSheet.create({
    generalContainer: {
        flex: 1,
        justifyContent: "center",
        padding: "5%",


    },
    formContaier: {

    },
    titleForm: {
        fontSize: 50,
        fontWeight: "bold",
        color: "#ffffff"
    },
    textInput: {
        fontWeight: "bold",
        color: "#ffffff",
        fontSize: 10
    },
    inputContainer: {
        marginTop: 30,
        gap: 15
    },
    input: {
        backgroundColor: "#190733",
        color: "#A4A4A4",
        borderRadius: 5,
        padding: 10,
        height: 50


    },

    textPresseable: {
        fontSize: 20,
        fontWeight: "medium",
        color: "#ffffff"
    }

})



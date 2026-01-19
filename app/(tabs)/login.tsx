import { useAuth } from "@/hooks/useAuth";
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from "expo-router";
import { ActivityIndicator, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



export default function Login() {
    const {
        handleSubmit,
        loanding,
        userEmail,
        userPassword,
        setEmail,
        setPassword
    } = useAuth()

    const router = useRouter()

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
                                        value={userEmail}
                                        onChangeText={setEmail}
                                    ></TextInput>
                                </View>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Tu contraseña"
                                        placeholderTextColor={"#A4A4A4"}
                                        value={userPassword}
                                        onChangeText={setPassword}
                                    ></TextInput>
                                </View>
                                <View>
                                    <Text style={{color:"#A4A4A4"}}>¿No tienes cuenta? Registrate <Text 
                                    style={{color:"#01e8f8ff", fontWeight: "bold",}}
                                    onPress={()=>{router.replace("/(tabs)/register")}}>aqui</Text> </Text>
                                </View>
                                <View>
                                    <Pressable onPress={handleSubmit}>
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
                                            <Text style={Style.textPresseable}>
                                                {loanding ? <ActivityIndicator size="large" color="#000000ff"/>:"Ingresar"}
                                            </Text>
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



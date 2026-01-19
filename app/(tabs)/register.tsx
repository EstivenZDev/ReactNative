import { useAuth } from "@/hooks/useAuth";
import { useRegister } from "@/hooks/useRegister";
import { LinearGradient } from 'expo-linear-gradient';
import { ActivityIndicator, ImageBackground, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";



export default function Register() {
    const {
        formData,
        handleInputChange,
        handleSubmit,
        loanding
    } = useRegister()

    return (
        <>
            <SafeAreaView style={{ flex: 1 }}>
                <ImageBackground
                    source={require("../../assets/images/background.png")}
                    style={{ flex: 1 }}>
                    <View style={Style.generalContainer} >
                        <View style={Style.formContaier}>

                            <Text style={Style.titleForm}>Se parte de la comunidad</Text>
                            <View style={Style.inputContainer}>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Documento"
                                        placeholderTextColor={"#A4A4A4"}
                                        value={formData.cc}
                                        onChangeText={(value) => handleInputChange('cc', value)}
                                    ></TextInput>
                                </View>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Nombre"
                                        placeholderTextColor={"#A4A4A4"}
                                        value={formData.name}
                                        onChangeText={(value) => handleInputChange('name', value)}
                                    ></TextInput>
                                </View>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Telefono"
                                        placeholderTextColor={"#A4A4A4"}
                                        value={formData.tel}
                                        onChangeText={(value) => handleInputChange('tel', value)}
                                    ></TextInput>
                                </View>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Correo"
                                        placeholderTextColor={"#A4A4A4"}
                                        value={formData.email}
                                        onChangeText={(value) => handleInputChange('email', value)}
                                    ></TextInput>
                                </View>
                                <View>

                                    <TextInput
                                        style={Style.input}
                                        placeholder="Contraseña"
                                        placeholderTextColor={"#A4A4A4"}
                                        value={formData.pass}
                                        onChangeText={(value) => handleInputChange('pass', value)}
                                    ></TextInput>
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
                                                {loanding ? <ActivityIndicator size="large" color="#000000ff"/>:"Crear"}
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



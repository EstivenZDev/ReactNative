import { handleLogin } from "@/services/user"
import { useState } from "react"
import { Alert } from "react-native"


export const useAuth = () => {

    const [loanding, setloading] = useState(false)
    const [userEmail, setEmail] = useState("")
    const [userPassword, setPassword] = useState("")


    const handleSubmit = async () => {
        setloading(true)
        try {
            const data = await handleLogin({ userEmail, userPassword })
            if (data.status === 200) {
                Alert.alert("Ingreso con exito")
            }
        } catch (error: any) {
            if (error.response?.status === 401) {
                Alert.alert("Credenciales erroneas")
            } else {
                Alert.alert("Error", "Error en el servidor. Intenta de nuevo")
            }
        } finally {
            setloading(false)
        }
    }
    return {
        handleSubmit,
        loanding,
        userEmail,
        userPassword,
        setEmail,
        setPassword
    }
}

import { handleRegister } from '@/services/user';
import React, { useState } from 'react'
import { Alert } from 'react-native';


interface FormData {
    cc: string;
    name: string;
    tel: string;
    email: string;
    pass: string;
}

export const useRegister = () => {
    const [formData, setFormData] = useState<FormData>({
        cc: '',
        name: '',
        tel: '',
        email: '',
        pass: ''
    })

    const [loanding, setLoanding] = useState(false)

    const handleInputChange = (name: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async () => {
        setLoanding(true)
        try {
            const response = await handleRegister(formData)
            Alert.alert(`${response}`)

        } catch(error:any) {
            if (error.response?.status === 401) {
                Alert.alert("Faltan campos")
            } else {
                Alert.alert("Error", "Error en el servidor. Intenta de nuevo")
            }
        } finally {
            setLoanding(false)
        }


    }




    return {
        formData,
        handleInputChange,
        handleSubmit,
        loanding,
    }

}

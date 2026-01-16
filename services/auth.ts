import axios from 'axios'

interface loginProps{
    userEmail:string;
    userPassword:string
}

export const handleLogin= async ({userEmail, userPassword}:loginProps)=>{
    const data = await axios.post("https://taskload-one.vercel.app/api/auth/login",{
        email:userEmail,
        pass: userPassword
    })
    return data
}
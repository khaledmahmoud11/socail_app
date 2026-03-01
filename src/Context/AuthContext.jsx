import axios from 'axios';
import React, { createContext, useEffect, useState } from 'react'
const base_url = import.meta.env.VITE_BASE_URL ;


export const AuthContext = createContext();
export default function AuthContextProvider({children}) {

    const [token, setToken] = useState(null)

    const [profileData, setProfileData] = useState(null)

    let userToken = localStorage.getItem("userToken");
    
    useEffect(()=>{
        if(userToken){
            setToken(userToken);
        }
    },[])

    async function getUserProfile(){
            let token = localStorage.getItem("userToken")
    console.log(token,"check token")
    let data = await axios.get(`${base_url}/users/profile-data`, {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    })

    console.log(data.data.data.user ,"user data")
    setProfileData(data.data.data.user)
    return data.data.data.user;
    }
    useEffect(() => {
        if(token){
            getUserProfile()
        }
    }, [token])
    return (
        <AuthContext.Provider value={{token, setToken ,profileData}}>
            {children}
        </AuthContext.Provider>
    )
}

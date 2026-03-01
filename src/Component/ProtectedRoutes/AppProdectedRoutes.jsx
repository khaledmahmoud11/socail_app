import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { AuthContext } from '../../Context/AuthContext'

export default function AppProdectedRoutes({children}) {
    const userToken=localStorage.getItem("userToken")
    let navigate=useNavigate()
    let {token}=useContext(AuthContext)
    useEffect(()=>{
        if(!token){
            navigate("/login")
        }
    },[token])

    return children
}

import React, { useContext, useEffect } from 'react'
import { useNavigate } from 'react-router'
import { AuthContext } from '../../Context/AuthContext'

export default function AuthProdectedRoutes({children}) {
    // const userToken=localStorage.getItem("userToken")
    let {token}=useContext(AuthContext)
    let navigate=useNavigate()
    useEffect(()=>{
        if(token){
            navigate("/")
        }
    },[token])

    return children
}

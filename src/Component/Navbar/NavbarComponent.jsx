import React, { useContext } from 'react'
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  DropdownItem,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  Input,
  Badge,
} from "@heroui/react";
import { CiHome } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import { FaGear } from "react-icons/fa6";
import { FaBars } from "react-icons/fa";


import logo from "../../assets/app_photos/1771039394530-c4f38738-a94d-4d75-93fa-02ec2d0341f4-route-logo.jfif"
import { NavLink, useNavigate } from 'react-router';
import { AuthContext } from '../../Context/AuthContext';
export default function NavbarComponent() {
    let navigate =useNavigate()
    let {setToken ,profileData}=useContext(AuthContext)
    console.log(profileData , "profileData");
    
  function handleLogOut(){
    localStorage.removeItem("userToken");
    navigate("/login");
    setToken(null);
  }
  return (
    <>
        <Navbar maxWidth='xl'>
        <NavbarBrand className='gap-3'>
          <img src={logo} alt="social_app_logo" width={40} className='rounded-2xl'/>
          <p className="font-bold text-inherit text-xl">Route Posts</p>
        </NavbarBrand>

        <NavbarBrand>
          <ul className='flex gap-5'>
            <li> <button onClick={()=>navigate("/")} className='flex gap-1 items-center font-bold cursor-pointer' > <CiHome /> Feed </button> </li>
            <li> <button onClick={()=>navigate("/profile")} to="profile" className='flex gap-1 items-center font-bold cursor-pointer' > <CiUser /> Profile </button>  </li>
            <li> <button className='flex gap-1 items-center font-bold cursor-pointer' > <FiMessageCircle /> Notifications </button> </li>

          </ul>
        </NavbarBrand>

        <NavbarContent as="div" justify="end">
          <Dropdown placement="bottom-end">
            <DropdownTrigger>
              <div className="flex items-center gap-2 cursor-pointer">
                <Avatar
                  isBordered
                  size="sm"
                  src={profileData?.photo}
                />
                <div className="flex items-center gap-2 ">
                  <span className="text-sm font-semibold">{profileData?.name}</span>
                  <span> <FaBars /> </span>
                </div>
              </div>
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="profile">
                <div className='flex items-center gap-2' onClick={()=>navigate("/profile")}>
                  <span><CiUser /></span>
                  <span >My Profile</span>
                </div>
              </DropdownItem>
              <DropdownItem key="settings">
                <div className='flex gap-2 items-center' onClick={()=>navigate("/settings")}>
                  <span> <FaGear /> </span>
                  <span>My settings</span>
                </div>
              </DropdownItem>
              
              <DropdownItem key="logout" onClick={()=>handleLogOut()}>
                <hr className='text-gray-300' />
              </DropdownItem>
              
              <DropdownItem key="logout" onClick={()=>handleLogOut()}>
                <span className='text-red-600'> Log Out </span>
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        </NavbarContent>
      </Navbar>
    </>
  )
}


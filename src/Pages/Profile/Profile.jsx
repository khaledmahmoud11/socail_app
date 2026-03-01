import React, { useContext, useEffect, useRef, useState } from 'react'
import coverPhoto from "../../assets/app_photos/pexels-pixabay-207130.jpg"
import { MdAlternateEmail } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { CiMail } from "react-icons/ci";
import { FaBookmark } from "react-icons/fa";
import { FaRegNewspaper } from "react-icons/fa6";
import { AuthContext } from '../../Context/AuthContext';
import { getMyPosts } from '../../services/PostServicies';
import Post from '../../Component/Post/Post';
import PostSkeleton from '../../Component/Skeletons/PostSkeleton';
import { Button, Input } from '@heroui/react';
import { FaCamera } from "react-icons/fa";
import { changeProfileImage } from '../../services/Profile';

export default function Profile() {

    function handlDeleteProfilePost(){
        fetchMyPosts(profileData.id)
    }

    const changePhoto = useRef();
    const [isChanging, setIsChanging] = useState(false)
    const [loading, setLoading] = useState(false)
    const [sendingProfileImage, setSendingProfileImage] = useState("")
    const [displayProfileImage, setDisplayProfileImage] = useState("")

    function handleChangeProfilePhoto(){
        changePhoto.current.click();
    }

    function handleUploadImage(){
        console.log(changePhoto.current.files[0]);
        setSendingProfileImage(changePhoto.current.files[0])
        setDisplayProfileImage(URL.createObjectURL(changePhoto.current.files[0]))
        setIsChanging(true)
    }
    async function fetchChange(){
        
        try {
            setLoading(true)
        const formData = new FormData();
        if (sendingProfileImage) {
            formData.append("photo", sendingProfileImage);
        }
        const response = await changeProfileImage(formData);
        console.log(response,"response for changeing photo ");
        setDisplayProfileImage("");
        setDisplayProfileImage("");
        } catch (error) {
        console.log(error)
        }finally{
            setIsChanging(false)
            setLoading(false)
        }

    }

    let {profileData}=useContext(AuthContext)
    console.log(profileData,"profileData for profilepage" )
    const [myPosts, setMyPosts] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    async function fetchMyPosts(userId){
        try {
            setIsLoading(true)
            let response = await getMyPosts(userId);
            console.log(response,"my ports only");
            setMyPosts(response.data.data.posts);
        } catch (error) {
            console.log(error)
        }finally{
            setIsLoading(false)
        }
      }
      useEffect(()=>{
        
        fetchMyPosts(profileData.id);
      },[])
  return (
    <>
        <div className='container mx-auto'>
            <div className="profileInfo rounded-xl my-4" >
                <div className='w-full h-[200px] rounded-xl ' >
                    <img src={coverPhoto} className=' rounded-xl w-full h-full object-cover' alt="cover_Photo" />
                    <div className='flex items-center gap-2 '>
                        <span></span>
                    </div>
                </div>
                <div className='p-4 rounded-xl shadow-[0_10px_15px_rgba(0,0,0,0.3)] -translate-y-10 space-y-3 '>
                    <div className='p-5 w-full bg-white  rounded-2xl container mx-auto'>
                        <div className='flex flex-col lg:items-center lg:flex-row lg:justify-between w-full'>
                            <div className='flex items-center gap-3'>
                                <div className='relative'>
                                    <img src={displayProfileImage || profileData?.photo} className="rounded-full w-[100px] h-[100px] " alt="" />
                                    <div className="absolute bottom-0 right-0 bg-blue-600 rounded-full p-2 cursor-pointer">
                                        <span onClick={()=>handleChangeProfilePhoto()} > <FaCamera className='text-white' /> </span>
                                        <Input onInput={()=>handleUploadImage()} className='hidden' ref={changePhoto} type='file' />
                                    </div>

                                </div>
                                <div className='space-y-2'>
                                    <h1 className='text-4xl font-bold'>{profileData?.name}</h1>
                                    <p className='text-xl text-gray-700 flex items-center gap-2'><MdAlternateEmail /> {profileData?.username} </p>
                                    <span className='text-blue-600 font-bold text-sm border-1 bg-blue-100 border-blue-200 rounded-xl px-1 flex items-center gap-2'> <FiUsers /> Route Posts member</span>
                                </div>
                            </div>
                            <div className='flex items-center justify-between lg:justify-start  gap-5'>
                                <div className='p-5 border-1 border-gray-200 rounded-xl text-center'>
                                    <h3 className='text-gray-700 text-xl'>Follower</h3>
                                    <p className='text-2xl font-bold'>{profileData?.followersCount}</p>
                                </div>
                                <div className='p-5 border-1 border-gray-200 rounded-xl text-center'>
                                    <h3 className='text-gray-700 text-xl'>Following</h3>
                                    <p className='text-2xl font-bold'>{profileData?.followingCount}</p>
                                </div>
                                <div className='p-5 border-1 border-gray-200 rounded-xl text-center'>
                                    <h3 className='text-gray-700 text-xl'>Bookmarks</h3>
                                    <p className='text-2xl font-bold'>{profileData?.bookmarksCount}</p>
                                </div>
                            </div>

                        </div>
                        <Button isLoading={loading} onClick={()=>fetchChange()} className={`bg-blue-600 text-white ${!isChanging ? "hidden" : ""} my-1`}> save change</Button>
                        <Button onClick={()=>{ setSendingProfileImage(""),setDisplayProfileImage(""),setIsChanging(false)}} className={`bg-blue-600 text-white ${!isChanging ? "hidden" : ""} my-1`}> cancel change</Button>

                    </div>
                    <hr className='text-gray-300 my-3' />
                    <div className='grid bg-white gap-3 grid-cols-3 items-stretch justify-between'>
                        <div className='col-span-3 lg:col-span-2 px-4 border-1 border-gray-300 rounded-xl shadow-sm'>
                            <h3 className='font-bold'>About</h3>
                            <p className='flex items-center gap-2 text-gray-700' > <CiMail /> {profileData?.email}</p>
                            <p className='flex items-center gap-2 text-gray-700' > <FiUsers/> Active on Route Posts</p>
                            <p></p>
                        </div>
                        <div className='space-y-3 col-span-3 lg:col-span-1 flex flex-col sm:flex-row lg:flex-col gap-2 items-stretch'>
                            <div className='border-1 border-gray-300 rounded-xl p-3 w-full flex-1'>
                                <h3 className='text-blue-700 font-bold'>My Post</h3>
                                <p className='text-xl font-bold'> {myPosts.length}</p>
                            </div>
                            <div className='border-1 border-gray-300 rounded-xl p-3 w-full flex-1'>
                                <h3 className='text-blue-700 font-bold'>Saved Post</h3>
                                <p className='text-xl font-bold'> 0</p>
                            </div>
                        </div>
                    </div>

                </div>
                <div className='p-4 border-1 border-gray-300 rounded-xl shadow-[0_10px_15px_rgba(0,0,0,0.3)] '>
                    <div className='flex justify-between items-center '>
                        <div className='flex gap-2 items-center'>
                            <span className='text-blue-500 font-bold p-2 border-1 border-gray-300 rounded-xl flex items-center gap-2 '> <FaRegNewspaper /> My Posts</span>
                            <span className='p-2 font-bold border-1 border-gray-300 rounded-xl flex items-center gap-2'><FaBookmark /> Saved</span>
                        </div>
                        <span className='text-xl font-bold'>{myPosts.length}</span>
                    </div>
                </div>
            </div>
            <div className='my posts space-y-5'>
                {isLoading ? <PostSkeleton />  :  <> {myPosts.map((post)=> <Post callBack={handlDeleteProfilePost} key={post.id} post={post} />)} </>}
            </div>
        </div>
    </>
  )
}

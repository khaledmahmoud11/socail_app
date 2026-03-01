import React, { useRef, useState } from 'react'
import { AiOutlineLike } from 'react-icons/ai'
import { BiRepost } from 'react-icons/bi'
import { FaRegComment } from 'react-icons/fa'
import { FaSpinner } from "react-icons/fa6";
import { FaImage } from "react-icons/fa6";
import { MdOutlineEmojiEmotions } from "react-icons/md";
import { IoSend } from "react-icons/io5";
import { IoCloseSharp } from "react-icons/io5";
import { FaHourglassEnd } from "react-icons/fa";

import { Link } from 'react-router'
import { createComment, getAllComments } from '../../services/CommentServices'
import { Button, Input } from '@heroui/react';
import { editPost } from '../../services/PostServicies';
export default function PostBody({ image , body , likesCount , id , sharesCount , commentsCount ,setComments , isEditing ,setIsEditing ,loadingComment,setloadingComment   }) {
  
  const photoComment = useRef();

  
  
  const [displayPhoto, setDisplayPhoto] = useState("")
  const [sendingPhoto, setSendingPhoto] = useState("")
  const [commentBody, setCommentBody] = useState("")
  
  const [commentloading, setCommentloading] = useState(false)
  const [loadingEdit, setLoadingEdit] = useState(false)
  const [postBody, setPostBody] = useState(body);
  
  async function handleUpdatePost(id){
        try {
          setLoadingEdit(true)
            const formData = new FormData();
            if(commentBody){
              formData.append("body",commentBody)
            }
            const response = await editPost(id,formData);
            console.log(response,"Updating post");
            setPostBody(commentBody)
            
        } catch (error) {
            console.log(error)
        }finally{
          setCommentBody("")
          setLoadingEdit(false)
          setIsEditing(false)
          
        }
    }

  function clickPhotoIcon(){
    photoComment.current.click();
  }
  function selectPhotoComment(){
    setSendingPhoto(photoComment.current.files[0])
    setDisplayPhoto(URL.createObjectURL(photoComment.current.files[0]))
  }
  function deleteDisplayPhoto(){
    setSendingPhoto("")
    setDisplayPhoto("")
  }

  async function handleSubmitComment(id){

    try{
      setCommentloading(true)
      const formData = new FormData();
      if(commentBody){
        formData.append("content",commentBody)
      }
      if(sendingPhoto){
        formData.append("image",sendingPhoto)
      }
      const response = await createComment(id,formData)
      console.log(response)
      setCommentBody("")
      setDisplayPhoto("")
      setSendingPhoto("")
      fetchAllComments(id)
    }catch(error){
      console.log(error)
    }finally{
      setCommentloading(false)
    }

  }

  async function fetchAllComments(postId){
    try{
      setloadingComment(true)
      const response = await getAllComments(postId);
      console.log(response)
      console.log(response.data.data.comments)
      setComments(response.data.data.comments)
    }catch(error){
      console.log(error)
    }finally{
      setloadingComment(false)
    }
  }

  return (
    <>
      <div className="postBody">
        
        {isEditing ? <textarea value={postBody} onChange={(e)=>setPostBody(e.target.value)} className='w-full h-24  outline-0 border-1 border-gray-300 rounded-xl shadow-md'> </textarea>  : <p className='px-3 py-2'> {postBody} </p> }
        
        {isEditing && <div className='w-full text-end my-2 '>
          <>
            <Button className=' font-bold mx-2 ' onClick={()=>setIsEditing(false)} >Cancel</Button>
            <Button isLoading={loadingEdit} className='bg-blue-600 text-white font-bold' onClick={()=>handleUpdatePost(id)} >Save</Button>
          </>
        </div> }  

        {image && <img src={image} alt="post_img" className='w-full h-[400px] object-cover' /> }
        <div className='flex justify-between items-center p-2'>
          <div className='flex items-center gap-2'>
            <span className='bg-blue-600 rounded-full p-1'> <AiOutlineLike className='text-white' /> </span>
            <p>{likesCount} Likes</p>
          </div>
          <div className='flex gap-3 items-center'>
            <span className='flex items-center gap-2 text-sm text-gray-600 '> <BiRepost /> {sharesCount} shares</span>
            <span  className='flex items-center gap-2 text-sm text-gray-600 '> {commentsCount} comments</span>
            <Link to={`/postDetails/${id}`} className='text-blue-600 cursor-pointer text-sm '> View Details</Link>
          </div>
        </div>
        <div className='actions p-4 flex justify-around items-center'>
          <span className='flex items-center gap-2'> <AiOutlineLike/> Like</span>
          <button onClick={()=>fetchAllComments(id)} disabled={loadingComment}  className="flex items-center gap-2 cursor-pointer disabled:text-gray-400 disabled:cursor-not-allowed"> <FaRegComment /> {loadingComment ? "loading..."   : "Comment"} </button>
          <span className='flex items-center gap-2'> <BiRepost /> Share</span>
        </div>

        <div className=' p-4 border-2 border-transparent focus-within:border-2 focus-within:border-gray-300 rounded-xl'>
          <Input
            placeholder='Write a Comment '
            className='mb-3'
            onChange={(e)=>setCommentBody(e.target.value)}
            value={commentBody}          
          />

          <div className='flex justify-between items-center'>
            <div className='flex items-center gap-3'>
              <span onClick={()=>clickPhotoIcon()} className='cursor-pointer' > <FaImage /> </span>
              <Input 
                type='file' 
                ref={photoComment} 
                className='hidden'
                onInput={()=>selectPhotoComment()}
              />
              <span> <MdOutlineEmojiEmotions /> </span>
            </div>
            <div>
              <button disabled={!commentBody && !sendingPhoto} onClick={()=>handleSubmitComment(id)} className={`p-2 rounded-full cursor-pointer hover:bg-blue-300 ${!commentloading ? 'text-blue-600 bg-white' : 'bg-gray-400 text-gray-200 cursor-not-allowed'}`}> {!commentloading ? <IoSend /> :    <FaHourglassEnd />  }  </button>
            </div>
            
          </div>
          <div>
            {displayPhoto  &&  
              <div className='relative'>
                <img src={displayPhoto} alt='commentPhoto' className='w-full h-[200px] object-cover rounded-xl' />
                <span onClick={()=>deleteDisplayPhoto()} className='bg-gray-900 rounded-full p-2 text-white absolute top-[10px] right-[10px] cursor-pointer'> <IoCloseSharp /></span>
              </div> 
            }
          </div>   
        </div>  
      </div>
      
    </>
  )
}

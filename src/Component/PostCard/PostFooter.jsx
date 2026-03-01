import React, { useContext, useEffect } from 'react'
import { useState } from 'react';
import {Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button, Input} from "@heroui/react";
import { BsThreeDots } from 'react-icons/bs';
import { AuthContext } from '../../Context/AuthContext';
import { DeleteComment, editComment } from '../../services/CommentServices';
import { toast } from 'react-toastify';

export default function PostFooter({ topComment , comments , postId , userId , loadingComment  }) {
    let {profileData}=useContext(AuthContext)

    const [showMoreComments, setShowMoreComments] = useState(2)
    const [editCommentId, setEditCommentId] = useState(null)
    const [newContent, setNewContent] = useState("")
    const [laodingChange, setLaodingChange] = useState(false)

    const [otherComments, setOtherComments] = useState([]);
    const [topCommentState, setTopCommentState] = useState(null);

    useEffect(() => {
        setTopCommentState(topComment);
        setOtherComments(comments?.filter(c => c._id !== topComment?._id));
    }, [topComment, comments]);
    

    async function handleDeleteComment( postId , commentId ){
        try {
            const response = await DeleteComment( postId , commentId);
            console.log(response)
            setOtherComments(prev => prev.filter(c => c._id !== commentId));

            if (topCommentState?._id === commentId) {
                setTopCommentState(null);
            }
            toast.success(response.data.message)
        } catch (error) {
            console.log(error)
        }
    }

    function changeInput(comment){
        setEditCommentId(comment._id);
        setNewContent(comment.content)
        // console.log("hi")
    }
    function handleCancelEditing(){
        setEditCommentId(null)
    }


    async function handleEditComment( postId , commentId){
        try{
            setLaodingChange(true)
            const formData = new FormData();
            if(newContent){
                formData.append("content",newContent)
            }
            const response = await editComment( postId , commentId  , formData )
            setTopCommentState(prev => prev && prev._id === commentId ? {...prev, content: newContent} : prev);
            setOtherComments(prev => prev.map(c => c._id === commentId ? {...c, content: newContent} : c));
            console.log(response)
            setEditCommentId(null)
        }catch(error){
            console.log(error)
        }finally{
            setLaodingChange(false)
        }
    }

    function formatDate(dateString) {
    const date = new Date(dateString);

    const options = {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true
    };

    return date.toLocaleString("en-US", options);
}

    return (
        <>  
            <div className="pstFooter p-2">
                {loadingComment && <> <p className='flex items-center justify-center text-gray-500 w-full py-2'> Loading Comments... </p> </> }
                {topComment && !loadingComment &&
                    <>
                        <div key={topComment._id} className='py-2 comment' >
                            <div className='flex gap-3'>
                                <img src={topComment.commentCreator.photo} alt="" className='w-[40px] h-[40px] rounded-full' />
                                <div className='px-3 py-2 w-full'>
                                    <h3 className='text-sm font-bold'>{topComment.commentCreator.name}</h3>
                                    {editCommentId === topComment._id ? <>
                                        <div className='flex items-center gap-2'>
                                            <Input className='border-2 border-gray-300 rounded-xl' type="text" value={newContent} onChange={(e)=>setNewContent(e.target.value)} />
                                            <Button isLoading={laodingChange} onClick={()=>handleEditComment(postId,topComment._id)} className='bg-blue-600 text-white font-bold'>save</Button>
                                            <Button onClick={()=>handleCancelEditing()} >cancel</Button>
                                        </div>
                                    
                                        </>   
                                    : 
                                        <div>
                                            { topComment.content && <p className='text-sm text-gray-700' >{topComment.content}</p>}
                                            { topComment.image && <img src={topComment.image} alt='commentPhoto' className='w-full h-[200px] object-cover rounded-xl' />}
                                    
                                        </div>   
                                    }
                                    <div className='flex justify-between items-center w-full'>
                                        <p className='text-gray-400 text-sm '> {formatDate(topComment.createdAt)} </p>
                                        {(topComment.commentCreator._id === profileData.id || userId === profileData.id) && 
                                            <>
                                                <div>
                                                    <Dropdown>
                                                    <DropdownTrigger>
                                                        <Button variant="bordered"> <BsThreeDots /> </Button>
                                                    </DropdownTrigger>
                                                    <DropdownMenu aria-label="Static Actions">
                                                        { topComment.commentCreator._id === profileData.id && <DropdownItem key="edit" className='cursors pointer' onClick={()=>changeInput(topComment)} >Edit Comment</DropdownItem>}
                                                        <DropdownItem key="delete" className="text-danger cursor-pointer" color="danger" onClick={()=>handleDeleteComment( postId , topComment._id)} >
                                                            Delete Comment
                                                        </DropdownItem>
                                                    </DropdownMenu>
                                                </Dropdown>
                                                </div>
                                            </>
                                        }
                                    </div>
                                    
                                </div>
                            </div>
                            
                        </div>
                            
                    </> 
                }
                { !topComment && !otherComments && <> <p className='flex items-center justify-center text-gray-500 w-full py-2'> No Comments Yet </p> </>}
                {otherComments && !loadingComment && otherComments.slice(0,showMoreComments).map((comment)=>{
                    return <>
                        <div key={comment._id} className='py-2 comment ' >
                            <div className='flex gap-3'>
                                <img src={comment.commentCreator.photo} alt="" className='w-[40px] h-[40px] rounded-full' />
                                <div className='px-3 py-2 w-full'>
                                    <h3 className='text-sm font-bold '>{comment.commentCreator.name}</h3>
                                    {editCommentId === comment._id ? <>
                                        <div className='flex items-center gap-2'>
                                            <Input className='border-2 border-gray-300 rounded-xl' type="text" value={newContent} onChange={(e)=>setNewContent(e.target.value)} />
                                            <Button isLoading={laodingChange} onClick={()=>handleEditComment(postId,comment._id)} className='bg-blue-600 text-white font-bold'>save</Button>
                                            <Button onClick={()=>handleCancelEditing()} >cancel</Button>
                                        </div>
                                    
                                        </>   
                                    : 
                                        <div>
                                            { comment.content && <p className='text-sm text-gray-700' >{comment.content}</p>}
                                            { comment.image && <img src={comment.image} alt='commentPhoto' className='w-full h-[200px] object-cover rounded-xl my-2' />}
                                    
                                        </div>   
                                    }
                                    <div className='flex justify-between items-center w-full'>
                                        <p className='text-gray-400 text-sm '> {formatDate(comment.createdAt)} </p>
                                        {(comment.commentCreator._id === profileData.id || userId === profileData.id) && 
                                            <>
                                                <div>
                                                    <Dropdown>
                                                    <DropdownTrigger>
                                                        <Button variant="bordered"> <BsThreeDots /> </Button>
                                                    </DropdownTrigger>
                                                    <DropdownMenu aria-label="Static Actions">
                                                        { comment.commentCreator._id === profileData.id && <DropdownItem key="edit" className='cursors pointer' onClick={()=>changeInput(comment)} >Edit Comment</DropdownItem>}
                                                        <DropdownItem key="delete" className="text-danger cursor-pointer" color="danger" onClick={()=>handleDeleteComment( postId , comment._id)} >
                                                            Delete Comment
                                                        </DropdownItem>
                                                    </DropdownMenu>
                                                </Dropdown>
                                                </div>
                                            </>
                                        }
                                    </div>
                                    
                                </div>
                            </div>
                        
                        </div>
                    </>
                })
                }
            </div>
            {otherComments.length > showMoreComments && <>
                <button onClick={()=> setShowMoreComments(showMoreComments +2)} className='text-blue-600 cursor-pointer p-3 hover:underline'>view more comments</button>
            </>}
        </>
    )
}

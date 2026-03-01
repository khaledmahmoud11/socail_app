import React from 'react'
import PostHeader from '../PostCard/PostHeader';
import PostBody from '../PostCard/PostBody';
import PostFooter from '../PostCard/PostFooter';
import { useState } from 'react';
// import { getAllPosts } from '../../services/PostServicies';
export default function Post({post , callBack}) {
        const [comments, setComments] = useState([]);
        const [isEditing, setIsEditing] = useState(false);
        const [loadingComment, setloadingComment] = useState(false);
  return (
    <>
            <div className='post border-2 border-gray-200 shadow-[0_6px_10px_rgba(0,0,0,0.25)] rounded-xl '>
                
                <PostHeader setIsEditing={setIsEditing} callBack={callBack} photo={post.user.photo} id={post.id} name={post.user.name} username={post.user.username} createdAt={post.createdAt} privacy={post.privacy} userId={post?.user._id}   />

                <PostBody isEditing={isEditing} setIsEditing={setIsEditing} setComments={setComments} image={post.image} body={post.body} likesCount={post.likesCount} sharesCount={post.sharesCount} commentsCount={post.commentsCount} id={post.id} loadingComment={loadingComment} setloadingComment={setloadingComment}   />

                <PostFooter userId={post?.user._id} postId={post.id} comments={comments}  topComment={post.topComment} loadingComment={loadingComment} setloadingComment={setloadingComment} />
            </div>
    </>
            )
}

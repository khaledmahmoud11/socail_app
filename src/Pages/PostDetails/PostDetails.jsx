import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getPostDetails } from '../../services/PostServicies';
import PostHeader from '../../Component/PostCard/PostHeader';
import PostBody from '../../Component/PostCard/PostBody';
import PostFooter from '../../Component/PostCard/PostFooter';
import PostSkeleton from '../../Component/Skeletons/PostSkeleton';

export default function PostDetails() {
    const [comments, setComments] = useState([])
      const [isEditing, setIsEditing] = useState(false);
const [loadingComment, setloadingComment] = useState(false);
  const {id} = useParams();
  const [post, setPost] = useState("")
  const navigate = useNavigate()
  function handleAfterDelete(){
    navigate("/")
  }
  console.log(id)
  useEffect(() => {
    async function fetchPostDetails(postId){
      let response = await getPostDetails(postId);
      console.log(response.data.data.post)
      setPost(response.data.data.post)
    }
    fetchPostDetails(id);
  }, [id])
  return (
    <>
      {post?    <>
      <div className='max-w-[700px] mx-auto'>
                <PostHeader setIsEditing={setIsEditing} photo={post.user.photo} id={post.id} name={post.user.name} createdAt={post.createdAt} privacy={post.privacy} userId={post?.user._id} callBack={handleAfterDelete} />

                <PostBody isEditing={isEditing} setIsEditing={setIsEditing} setComments={setComments} image={post.image} body={post.body} likesCount={post.likesCount} sharesCount={post.sharesCount} commentsCount={post.commentsCount} id={post.id} loadingComment={loadingComment} setloadingComment={setloadingComment} />

                <PostFooter comments={comments}  topComment={post.topComment} loadingComment={loadingComment} setloadingComment={setloadingComment} />
    </div></>  : <PostSkeleton />}
    </>
  )
}

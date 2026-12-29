import { useEffect, useState } from "react";
interface Posts{
    userId:number
    id:number
    title:string
    body:string
}
function Post(){
    const [posts, setPosts]=useState<Posts[]>([])
    useEffect(()=>{
     async function fetchPost(){
        const responce=await fetch('https://jsonplaceholder.typicode.com/posts')
        const data=await responce.json()                                                    
        setPosts(data)
    }
    fetchPost()
},[])
     let postList=posts.map(post=>(
        <li key={post.id}>{post.userId}
        {post.title} {post.body}</li>
     ))
     return(
        <div>
            <h1>Posts List</h1>
            <ul>
                {postList}
            </ul>
        </div>
     )  
    }
export default Post
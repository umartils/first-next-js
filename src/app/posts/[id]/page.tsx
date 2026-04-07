import React from 'react'
import { getPostById } from "@/lib/api";

interface PageProps {
    params: {
        id: number;
    }
}
async function page({params} : PageProps) {
    // const id = params.id;
    const {id} = await params;
    const post = await getPostById(id);
    console.log(post);
  return (
    <div className="post-detail">
        <h1>{post.title}</h1>
        <div className="content">{post.body}</div>
    </div>
  )
}

export default page
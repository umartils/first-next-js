import Link from "next/link"
import { Post } from "@/types/post"

interface PostListProps {
    lastPost: Post[];
}

export default function PostList({ lastPost }: PostListProps) {
    // const { lastPost } = props;
    return (
        <div className="post-list">
            {
                lastPost.map((post) => (
                <div className="post-item" key={post.id}>
                    <h2><Link href={`posts/${post.id}`}>{post.title}</Link></h2>
                    {/* <p>{post.body}</p> */}
                </div>
                ))
            }
        </div>
    )
}
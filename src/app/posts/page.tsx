import Link from "next/link";
import { getAllPost } from "@/lib/api";
import PostList from "@/components/PostList";

export default async function Home() {
  const allPost = await getAllPost();
  return (
    <>
      <div className="main-heading">
        <h2>Daftar Post</h2>
        <p className="subtitle">
          Your journey to building amazing applications starts here. Lorem ipsum
          dolor sit amet consectetur adipisicing elit. Vero beatae, autem
          tempora consectetur eum illum non dolor dicta quos eius?
        </p>
      </div>
      <PostList lastPost={allPost} />
    </>
  );
}

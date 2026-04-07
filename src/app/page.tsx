import Link from "next/link";
import { getLastPost } from "@/lib/api";
import PostList from "@/components/PostList";

export default async function Home() {
  const lastPost = await getLastPost();
  return (
    <>
      <div className="main-heading">
        <h1>Welcome to Next.js!</h1>
        <p className="subtitle">
          Your journey to building amazing applications starts here. Lorem ipsum
          dolor sit amet consectetur adipisicing elit. Vero beatae, autem
          tempora consectetur eum illum non dolor dicta quos eius?
        </p>
      </div>
      <PostList lastPost={lastPost} />
    </>
  );
}

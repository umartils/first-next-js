import { Post } from "@/types/post";

export async function getLastPost(): Promise<Post> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=10"
  );
  const posts = await res.json();
  return posts;
}

export async function getAllPost(): Promise<Post> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts`
  );
  const post = await res.json();
  return post;
}

export async function getPostById(id: number): Promise<Post> {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`
  );
  const post = await res.json();
  return post;
}
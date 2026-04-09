import type { Post } from "../types/post"; //Импорт только типа

const BASE_URL = "https://jsonplaceholder.typicode.com"; //Базовый URL API

export const fetchPosts = async (): Promise<Post[]> => { //Функция возвращения Promise массива постов
  const res = await fetch(`${BASE_URL}/posts`);
  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }
  return res.json();
};

export const fetchPostById = async (id: number): Promise<Post> => {
  const res = await fetch(`${BASE_URL}/posts/${id}`);
  if (!res.ok) {
    throw new Error("Failed to fetch post");
  }
  return res.json();
};
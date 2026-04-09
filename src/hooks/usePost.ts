import { useQuery } from "@tanstack/react-query";
import { fetchPostById } from "../api/posts";

export const usePost = (id: number | null) => { //Хук для поста
  return useQuery({
    queryKey: ["post", id], //Уникальный ключ - id поста
    queryFn: () => fetchPostById(id!), //Запрос поста
    enabled: !!id, //Не запускать без id
  });
};
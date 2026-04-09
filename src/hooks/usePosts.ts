import { useQuery } from "@tanstack/react-query"; //Хук для работы с серверными данными
import { fetchPosts } from "../api/posts"; //Функция запроса к API

export const usePosts = () => { //Хук
  return useQuery({
    queryKey: ["posts"], //Ключ кэша
    queryFn: fetchPosts, //Функция, которая делает запрос
    staleTime: 1000 * 60 * 5, //5 минут данные считаются “свежими” (не будет повторного запроса)
  });
};
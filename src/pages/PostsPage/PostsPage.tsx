import { useSearchParams, useNavigate } from "react-router-dom";
import { usePosts } from "../../hooks/usePosts";
import { PostCard } from "../../components/PostCard/PostCard";
import { Pagination } from "../../components/Pagination/Pagination";
import styles from "./PostsPage.module.css";

const POSTS_PER_PAGE = 10;

export const PostsPage = () => {
  const { data: posts = [], isLoading, isError } = usePosts();

  const [searchParams, setSearchParams] = useSearchParams(); //Работа с URL
  const navigate = useNavigate(); //Переходы между страницами

  const pageParam = Number(searchParams.get("page")); //page из URL
  const page = Number.isNaN(pageParam) || pageParam < 1 ? 1 : pageParam; //Защита от мусора

  const start = (page - 1) * POSTS_PER_PAGE; //Вычисление индекса первого поста на странице
  const paginatedPosts = posts.slice(start, start + POSTS_PER_PAGE); //Выбор 10 постов

  if (isLoading) return <p>Loading...</p>; //Состояние UI
  if (isError) return <p>Ошибка загрузки постов</p>; //Состояние UI

  return (
    <div className={styles.container}>
      <h1>Posts</h1>

      {paginatedPosts.map((post) => ( //Рендер списка
        <PostCard
          key={post.id}
          id={post.id}
          title={post.title}
          body={post.body}
          onClick={() => navigate(`/post/${post.id}?page=${page}`)} //Переход с сохранением страницы
        />
      ))}

      <Pagination
        total={posts.length}
        perPage={POSTS_PER_PAGE}
        currentPage={page}
        onChange={(p) => setSearchParams({ page: String(p) })}
      />
    </div>
  );
};
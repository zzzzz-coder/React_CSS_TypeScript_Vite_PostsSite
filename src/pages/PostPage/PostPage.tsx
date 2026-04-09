import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { usePost } from "../../hooks/usePost";

export const PostPage = () => {
  const { id } = useParams(); //Взять id из URL
  const postId = id ? Number(id) : null; //привоtcnb id к числу

  const { data: post, isLoading, isError } = usePost(postId); //Загрузка поста

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const page = searchParams.get("page") || "1"; //Сохранение страницы для возврата

  if (isLoading) return <p>Loading...</p>;
  if (isError || !post) return <p>Ошибка загрузки поста</p>;

  return (
    <div>
      <button onClick={() => navigate(`/?page=${page}`)}>Назад</button> {/*Кнопка возврата назад*/}

      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  );
};
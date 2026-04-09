import { createBrowserRouter } from "react-router-dom"; //Импорт функции для создания роутера (SPA-навигация без перезагрузки страницы)
import { PostsPage } from "../pages/PostsPage/PostsPage"; //Импорт страниц (компонентов), которые будут отображаться по разным URL
import { PostPage } from "../pages/PostPage/PostPage"; 

export const router = createBrowserRouter([ //Создание роутера и его экспорт
  {
    path: "/", //Главная страница показывает список постов
    element: <PostsPage />,
  },
  {
    path: "/post/:id", //Динамический роут
    element: <PostPage />,
  },
]);
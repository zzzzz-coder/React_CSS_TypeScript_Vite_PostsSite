import React from "react";
import ReactDOM from "react-dom/client"; //API для рендера React-приложения
import { RouterProvider } from "react-router-dom"; //Провайдер, который включает роутинг
import { router } from "./app/router"; //Подключение роутера

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"; //Импорт React Query: c QueryClient в роли ядра и Provider для доступа к кэшу

const queryClient = new QueryClient(); //Создание клиента для хранения данных

ReactDOM.createRoot(document.getElementById("root")!).render( //Указание найти элемент с id root в котором отрендерится приложение
  <React.StrictMode> {/*Dev-режим для отслеживания багов*/}
    <QueryClientProvider client={queryClient}> {/*Подключение React Query к приложению*/}
      <RouterProvider router={router} /> {/*Включение маршрутизации*/}
    </QueryClientProvider>
  </React.StrictMode>
);
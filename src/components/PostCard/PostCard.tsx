import styles from "./PostCard.module.css";

interface Props { //Типы пропсов
  id: number; //id для логики
  title: string; //Данные поста
  body: string; //Данные поста
  onClick: () => void; //Обработчик клика
}

export const PostCard = ({ title, body, onClick }: Props) => { //Компонент карточки поста
  return (
    <div className={styles.card} onClick={onClick}> {/*Кликабельная карточка*/}
      <h3>{title}</h3>
      <p>{body.slice(0, 100)}...</p> {/*Обрезание текста до 100 символов*/}
    </div>
  );
};
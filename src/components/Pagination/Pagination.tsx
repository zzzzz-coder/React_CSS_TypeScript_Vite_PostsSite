import styles from "./Pagination.module.css";

interface Props {
  total: number;
  perPage: number;
  currentPage: number;
  onChange: (page: number) => void;
}

export const Pagination = ({
  total,
  perPage,
  currentPage,
  onChange,
}: Props) => {
  const pages = Math.ceil(total / perPage); //Cколько всего страниц

  return (
    <div className={styles.container}>
      {Array.from({ length: pages }).map((_, i) => { //Cоздание массива страниц и его нумерование
        const page = i + 1; //Номера страниц с 1

        return (
          <button
            key={page}
            onClick={() => onChange(page)} //Смена страницы
            className={page === currentPage ? styles.active : ""}
          >
            {page}
          </button>
        );
      })}
    </div>
  );
};